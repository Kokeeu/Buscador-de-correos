import logging
from typing import List, Dict

import config
import places_client
import scraper
import output

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger(__name__)


def main():
    lat = 9.9281
    lng = -84.0907
    radio = 5000
    query = None

    logger.info("Buscando negocios...")
    negocios = places_client.buscar_negocios(
        lat=lat,
        lng=lng,
        radio=radio,
        query=query,
        max_resultados=60,
    )

    logger.info(f"Se encontraron {len(negocios)} negocios con sitio web")

    resultados: List[Dict] = []
    for i, negocio in enumerate(negocios, 1):
        logger.info(f"[{i}/{len(negocios)}] {negocio['nombre']} - {negocio['url']}")
        datos = scraper.extraer_emails_de_sitio(negocio["url"])
        resultados.append({
            "nombre": negocio["nombre"],
            "url": negocio["url"],
            "direccion": negocio.get("direccion", ""),
            "emails": datos.get("emails", []),
            "notas": datos.get("notas", ""),
        })

    output.guardar_csv(resultados, ruta="resultados.csv")
    logger.info(f"Listo. {len(resultados)} registros guardados en resultados.csv")


if __name__ == "__main__":
    main()
