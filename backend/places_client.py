import logging
import requests
from typing import List, Dict, Optional, Tuple

from config import GOOGLE_API_KEY

logger = logging.getLogger(__name__)

BASE_URL = "https://places.googleapis.com/v1/places"
FIELD_MASK = "places.displayName,places.websiteUri,places.formattedAddress"


def _headers():
    return {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_API_KEY,
        "X-Goog-FieldMask": FIELD_MASK,
    }


def _parsear_lugar(lugar: Dict) -> Optional[Dict]:
    nombre = lugar.get("displayName", {}).get("text", "")
    url = lugar.get("websiteUri", "")
    direccion = lugar.get("formattedAddress", "")
    if not url:
        return None
    return {
        "nombre": nombre,
        "url": url,
        "direccion": direccion,
    }


def _build_request_body(
    lat: Optional[float] = None,
    lng: Optional[float] = None,
    radio: int = 1500,
    query: Optional[str] = None,
    max_resultados: int = 20,
    page_token: Optional[str] = None,
) -> Dict:
    body = {}
    if query:
        body["textQuery"] = query
    else:
        body["locationRestriction"] = {
            "circle": {
                "center": {"latitude": lat, "longitude": lng},
                "radius": radio,
            }
        }
    body["maxResultCount"] = max_resultados
    if page_token:
        body["pageToken"] = page_token
    return body


def buscar_pagina(
    lat: Optional[float] = None,
    lng: Optional[float] = None,
    radio: int = 1500,
    query: Optional[str] = None,
    max_resultados: int = 20,
    page_token: Optional[str] = None,
) -> Tuple[List[Dict], Optional[str]]:
    if query:
        endpoint = f"{BASE_URL}:searchText"
    elif lat is not None and lng is not None:
        endpoint = f"{BASE_URL}:searchNearby"
    else:
        raise ValueError("Debes proporcionar un query o latitud y longitud")

    body = _build_request_body(lat, lng, radio, query, max_resultados, page_token)

    try:
        response = requests.post(endpoint, headers=_headers(), json=body, timeout=10)
        if response.status_code != 200:
            logger.error(f"Google Places respondio {response.status_code}: {response.text}")
        response.raise_for_status()
    except requests.RequestException as e:
        logger.error(f"Error al consultar Google Places: {e}")
        return [], None

    data = response.json()
    lugares = [_parsear_lugar(l) for l in data.get("places", [])]
    lugares = [l for l in lugares if l]
    next_page_token = data.get("nextPageToken")
    return lugares, next_page_token


def buscar_negocios(
    lat: Optional[float] = None,
    lng: Optional[float] = None,
    radio: int = 1500,
    query: Optional[str] = None,
    max_resultados: int = 60,
) -> List[Dict]:
    resultados = []
    page_token = None
    paginas = 0
    max_paginas = 3

    while len(resultados) < max_resultados and paginas < max_paginas:
        paginas += 1
        cantidad = min(20, max_resultados - len(resultados))
        lugares, page_token = buscar_pagina(
            lat=lat,
            lng=lng,
            radio=radio,
            query=query,
            max_resultados=cantidad,
            page_token=page_token,
        )
        resultados.extend(lugares)
        if not page_token:
            break

    return resultados
