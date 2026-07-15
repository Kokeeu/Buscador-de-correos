import csv
from io import StringIO
from typing import List, Dict


COLUMNAS = ["Nombre", "URL", "Correos", "Direccion", "Notas"]


def _formatear_fila(r: Dict) -> Dict:
    return {
        "Nombre": r.get("nombre", ""),
        "URL": r.get("url", ""),
        "Correos": "; ".join(r.get("emails", [])),
        "Direccion": r.get("direccion", ""),
        "Notas": r.get("notas", ""),
    }


def guardar_csv(resultados: List[Dict], ruta: str = "resultados.csv"):
    with open(ruta, mode="w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=COLUMNAS)
        writer.writeheader()
        for r in resultados:
            writer.writerow(_formatear_fila(r))


def exportar_csv_buffer(resultados: List[Dict]) -> str:
    buffer = StringIO()
    writer = csv.DictWriter(buffer, fieldnames=COLUMNAS)
    writer.writeheader()
    for r in resultados:
        writer.writerow(_formatear_fila(r))
    return buffer.getvalue()
