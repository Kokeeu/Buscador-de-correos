import logging
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import List, Dict, Optional
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from requests.exceptions import (
    ConnectionError,
    RequestException,
    SSLError,
    Timeout,
)

from config import HEADERS_SCRAPER, TIMEOUT_SCRAPER

logger = logging.getLogger(__name__)

EMAIL_REGEX = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")

EXTENSIONES_IMAGEN = {".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".bmp", ".ico"}

PALABRAS_CONTACTO = [
    "contacto", "contact", "about", "nosotros", "escribenos", "escríbenos",
    "team", "ubicacion", "ubicación", "nuestro", "escribir", "soporte",
]

MAX_PAGINAS_CONTACTO = 3


def _es_email_valido(email: str) -> bool:
    return not any(email.lower().endswith(ext) for ext in EXTENSIONES_IMAGEN)


def _normalizar_url(base: str, href: str) -> Optional[str]:
    if not href:
        return None
    url = urljoin(base, href)
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https"):
        return None
    return url


def _extraer_emails_texto(soup: BeautifulSoup) -> List[str]:
    for tag in soup.find_all(["img", "svg", "source"]):
        tag.decompose()
    texto = soup.get_text(separator=" ")
    emails = EMAIL_REGEX.findall(texto)
    validos = [e for e in emails if _es_email_valido(e)]
    return list(dict.fromkeys(validos))


def _encontrar_links_contacto(soup: BeautifulSoup, base_url: str) -> List[str]:
    links = []
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        texto = a.get_text(strip=True).lower()
        url_lower = href.lower()
        if any(p in texto or p in url_lower for p in PALABRAS_CONTACTO):
            url = _normalizar_url(base_url, href)
            if url:
                links.append(url)
    return list(dict.fromkeys(links))[:MAX_PAGINAS_CONTACTO]


def _scrapear_url(url: str) -> Dict:
    try:
        response = requests.get(url, headers=HEADERS_SCRAPER, timeout=TIMEOUT_SCRAPER)
        response.raise_for_status()
        soup = BeautifulSoup(response.content, "lxml")
        return {"soup": soup, "error": None}
    except Timeout:
        return {"soup": None, "error": "Timeout al cargar la pagina"}
    except SSLError:
        return {"soup": None, "error": "Error SSL"}
    except ConnectionError:
        return {"soup": None, "error": "Error de conexion"}
    except RequestException as e:
        return {"soup": None, "error": f"Error de request: {e}"}
    except Exception as e:
        return {"soup": None, "error": f"Error inesperado: {e}"}


def extraer_emails_de_sitio(url: str) -> Dict:
    resultado = {
        "emails": [],
        "notas": "",
        "urls_revisadas": [url],
    }

    principal = _scrapear_url(url)
    if principal["error"]:
        resultado["notas"] = principal["error"]
        return resultado

    emails = _extraer_emails_texto(principal["soup"])
    if emails:
        resultado["emails"] = emails
        resultado["notas"] = "Email encontrado en pagina principal"
        return resultado

    links_contacto = _encontrar_links_contacto(principal["soup"], url)
    if not links_contacto:
        resultado["notas"] = "No se encontraron emails ni enlaces de contacto"
        return resultado

    for link in links_contacto:
        resultado["urls_revisadas"].append(link)
        sub = _scrapear_url(link)
        if sub["error"]:
            continue
        emails = _extraer_emails_texto(sub["soup"])
        if emails:
            resultado["emails"] = emails
            resultado["notas"] = f"Email encontrado en pagina de contacto: {link}"
            return resultado

    resultado["notas"] = "No se encontraron emails en la pagina principal ni en enlaces de contacto"
    return resultado


def scrapear_negocios_concurrente(negocios: List[Dict], max_workers: int = 5, on_progress=None) -> List[Dict]:
    if not negocios:
        return []

    resultados = [None] * len(negocios)
    total = len(negocios)

    def _scrapear_con_indice(args):
        idx, negocio = args
        logger.info(f"[{idx + 1}/{total}] {negocio['nombre']}")
        datos = extraer_emails_de_sitio(negocio["url"])
        if on_progress:
            on_progress(idx + 1, total)
        return idx, {
            "nombre": negocio["nombre"],
            "url": negocio["url"],
            "direccion": negocio.get("direccion", ""),
            "emails": datos.get("emails", []),
            "notas": datos.get("notas", ""),
        }

    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        futures = {executor.submit(_scrapear_con_indice, (i, n)): i for i, n in enumerate(negocios)}
        for future in as_completed(futures):
            idx, resultado = future.result()
            resultados[idx] = resultado

    return resultados
