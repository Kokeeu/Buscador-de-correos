import json
import logging
import threading
import time
import uuid
from typing import List, Dict, Optional

from flask import Flask, jsonify, request, Response
from flask_cors import CORS

import config
import geocoding
import places_client
import scraper
from output import exportar_csv_buffer

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

MAX_PAGINAS = 3
PROGRESO = {}
PROGRESO_LOCK = threading.Lock()


def _buscar_todos(lat, lng, radio, query, max_resultados, on_progress=None):
    if query:
        negocios = places_client.buscar_negocios(query=query, max_resultados=max_resultados)
    else:
        negocios = places_client.buscar_negocios(lat=lat, lng=lng, radio=radio, max_resultados=max_resultados)
    return scraper.scrapear_negocios_concurrente(negocios, max_workers=5, on_progress=on_progress)


def _buscar_solo_con_correo(
    lat: Optional[float],
    lng: Optional[float],
    radio: Optional[int],
    query: Optional[str],
    max_resultados: int,
    on_progress=None,
):
    resultados = []
    page_token = None
    paginas = 0
    total_consultados = 0

    while len(resultados) < max_resultados and paginas < MAX_PAGINAS:
        paginas += 1
        lugares, page_token = places_client.buscar_pagina(
            lat=lat,
            lng=lng,
            radio=radio,
            query=query,
            max_resultados=20,
            page_token=page_token,
        )

        if not lugares:
            break

        total_consultados += len(lugares)
        if on_progress:
            on_progress(0, total_consultados)

        scrapeados = scraper.scrapear_negocios_concurrente(lugares, max_workers=5, on_progress=on_progress)
        for r in scrapeados:
            if r["emails"]:
                resultados.append(r)
                if len(resultados) >= max_resultados:
                    break

        if not page_token:
            break

    descartados = total_consultados - len(resultados)
    logging.info(f"Modo solo con correo: {len(resultados)} encontrados, {total_consultados} consultados, {descartados} descartados")
    return resultados, total_consultados, paginas


def _actualizar_progreso(session_id, **kwargs):
    with PROGRESO_LOCK:
        if session_id in PROGRESO:
            PROGRESO[session_id].update(kwargs)


def ejecutar_busqueda(session_id, data):
    _actualizar_progreso(session_id, estado="google", mensaje="Consultando Google Places...", total=0, procesados=0)
    try:
        tipo = data.get("tipo", "coordenadas")
        max_resultados = int(data.get("max_resultados", 60))
        solo_con_correo = bool(data.get("solo_con_correo", False))

        if tipo == "query":
            query = data.get("query", "").strip()
            if not query:
                raise ValueError("El query es obligatorio")
            lat = None
            lng = None
            radio = None
        else:
            query = None
            lat = float(data.get("lat", 0))
            lng = float(data.get("lng", 0))
            radio = int(data.get("radio", 5000))

        def on_progress(procesados, total):
            _actualizar_progreso(session_id, estado="scraping", mensaje="Scrapeando sitios web...", total=total, procesados=procesados)

        if solo_con_correo:
            resultados, total_consultados, paginas = _buscar_solo_con_correo(
                lat, lng, radio, query, max_resultados, on_progress=on_progress
            )
            meta = {
                "total_consultados": total_consultados,
                "total_con_correo": len(resultados),
                "paginas_consultadas": paginas,
                "max_resultados": max_resultados,
                "solo_con_correo": True,
            }
        else:
            resultados = _buscar_todos(lat, lng, radio, query, max_resultados, on_progress=on_progress)
            meta = {
                "total_consultados": len(resultados),
                "total_con_correo": sum(1 for r in resultados if r["emails"]),
                "max_resultados": max_resultados,
                "solo_con_correo": False,
            }

        _actualizar_progreso(
            session_id,
            estado="completado",
            mensaje="Busqueda completada",
            resultados=resultados,
            meta=meta,
            total=len(resultados),
            procesados=len(resultados),
        )

    except Exception as e:
        logging.exception("Error en busqueda")
        _actualizar_progreso(session_id, estado="error", mensaje=str(e), error=str(e))


@app.route("/api/buscar", methods=["POST"])
def api_buscar():
    data = request.get_json() or {}
    session_id = str(uuid.uuid4())
    with PROGRESO_LOCK:
        PROGRESO[session_id] = {
            "estado": "inicio",
            "mensaje": "Iniciando busqueda...",
            "total": 0,
            "procesados": 0,
            "resultados": [],
            "meta": {},
            "error": None,
        }
    hilo = threading.Thread(target=ejecutar_busqueda, args=(session_id, data))
    hilo.daemon = True
    hilo.start()
    return jsonify({"ok": True, "session_id": session_id})


@app.route("/api/buscar/progreso", methods=["GET"])
def api_buscar_progreso():
    session_id = request.args.get("id")
    if not session_id or session_id not in PROGRESO:
        return jsonify({"ok": False, "error": "Sesion no encontrada"}), 404

    def generar_eventos():
        while True:
            with PROGRESO_LOCK:
                p = PROGRESO[session_id].copy()
            payload = {
                "estado": p["estado"],
                "mensaje": p["mensaje"],
                "total": p["total"],
                "procesados": p["procesados"],
            }
            if p["estado"] in ("completado", "error"):
                payload["data"] = p.get("resultados", [])
                payload["meta"] = p.get("meta", {})
                payload["error"] = p.get("error")
            yield f"data: {json.dumps(payload)}\n\n"
            if p["estado"] in ("completado", "error"):
                break
            time.sleep(0.5)

    return Response(generar_eventos(), mimetype="text/event-stream")


@app.route("/api/exportar", methods=["POST"])
def api_exportar():
    data = request.get_json() or {}
    resultados = data.get("data", [])
    if not resultados:
        return jsonify({"ok": False, "error": "No hay resultados para exportar"}), 400

    csv_text = exportar_csv_buffer(resultados)
    return Response(
        csv_text,
        mimetype="text/csv; charset=utf-8-sig",
        headers={
            "Content-Disposition": "attachment; filename=resultados.csv"
        }
    )


@app.route("/api/geocodificar", methods=["GET"])
def api_geocodificar():
    q = request.args.get("q", "").strip()
    return jsonify(geocoding.geocodificar(q))


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"ok": True})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
