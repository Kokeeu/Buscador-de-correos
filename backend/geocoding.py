import logging
from typing import Dict, Optional

import requests

from config import HEADERS_SCRAPER

logger = logging.getLogger(__name__)

NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"


def geocodificar(direccion: str) -> Dict:
    if not direccion or not direccion.strip():
        return {"ok": False, "error": "La direccion es obligatoria"}

    params = {
        "q": direccion.strip(),
        "format": "json",
        "limit": 1,
    }

    try:
        response = requests.get(
            NOMINATIM_URL,
            params=params,
            headers={**HEADERS_SCRAPER, "User-Agent": "BuscadorCorreos/1.0"},
            timeout=10,
        )
        response.raise_for_status()
        data = response.json()
        if not data:
            return {"ok": False, "error": "No se encontro la direccion"}

        lugar = data[0]
        return {
            "ok": True,
            "lat": float(lugar["lat"]),
            "lng": float(lugar["lon"]),
            "display_name": lugar.get("display_name", ""),
        }
    except requests.Timeout:
        return {"ok": False, "error": "Timeout al consultar Nominatim"}
    except requests.RequestException as e:
        logger.error(f"Error en geocoding: {e}")
        return {"ok": False, "error": f"Error al consultar Nominatim: {e}"}
    except Exception as e:
        logger.exception("Error inesperado en geocoding")
        return {"ok": False, "error": str(e)}
