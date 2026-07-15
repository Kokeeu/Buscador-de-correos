# Agent Guide — Buscador de Correos de Negocios Locales

Este documento orienta a cualquier agente que trabaje en el mantenimiento o extension de este proyecto.

## Proposito

Aplicacion que encuentra correos electronicos de negocios locales combinando:
- **Fase 1:** Google Places API (New Places API v1) para obtener negocios y sus sitios web.
- **Fase 2:** Web scraping con `requests` + `BeautifulSoup` + regex para extraer emails.
- **Interfaz:** React + Tailwind CSS v4 + Flask API.

## Stack tecnologico

- **Backend:** Python 3.12+, Flask, `requests`, `beautifulsoup4`, `lxml`, `python-dotenv`, `flask-cors`.
- **Frontend:** React 19, Vite 8, JavaScript (JSX), Tailwind CSS v4.
- **Comunicacion:** REST API con CORS (`/api/buscar`, `/api/exportar`, `/api/health`).

## Estructura de carpetas

```
buscador_correos_negocios/
├── backend/
│   ├── app.py              # Flask API
│   ├── config.py           # Variables de entorno (GOOGLE_API_KEY)
│   ├── places_client.py    # Google Places API v1
│   ├── scraper.py          # Scraping de emails
│   ├── output.py           # CSV en disco y buffer
│   ├── main.py             # Script CLI standalone
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/     # Hero, SearchForm, ResultsTable, Button, Input, LoadingState
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css       # Tailwind v4 + tokens Perk
│   ├── vite.config.js
│   ├── package.json
│   └── dist/               # Build de produccion
├── design.md               # Design system Perk
├── README.md
└── agent.md                # Este archivo
```

## Reglas de backend

- No agregar comentarios en el codigo.
- Manejo de excepciones estricto: timeout, SSL, conexion, request, parsing.
- Timeout de scraping: 5 segundos (`config.py`).
- No modificar la estructura de datos de retorno: cada negocio debe incluir `nombre`, `url`, `direccion`, `emails`, `notas`.
- La API key de Google debe estar en `backend/.env` como `GOOGLE_API_KEY`.
- El backend expone CORS para desarrollo local.

## Reglas de frontend

- Seguir el design system **Perk** documentado en `design.md`.
- Usar los tokens de Tailwind definidos en `index.css`.
- No usar `box-shadow`.
- Solo dos pesos tipograficos: 400 y 500.
- Botones primarios: fondo `electric-lime`, texto `off-black-ink`, `rounded-[28px]`.
- Cards y contenedores: `rounded-[28px]`.
- Pills y tabs: `rounded-full`.
- El frontend apunta a `http://localhost:5000/api` por defecto.

## Como ejecutar

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend (desarrollo)

```bash
cd frontend
npm install
npm run dev
```

### Produccion

```bash
cd frontend
npm run build
```

Luego servir el backend para que entregue `frontend/dist/` o usar un servidor estatico.

## Como extender

- **Mas paginas de contacto:** modificar `PALABRAS_CONTACTO` en `scraper.py`.
- **Concurrencia:** envolver el bucle de scraping en `concurrent.futures` sin romper el formato de retorno.
- **Nuevos endpoints:** agregarlos en `backend/app.py` y consumirlos desde `frontend/src/App.jsx` o un nuevo componente.
- **Tests:** verificar con `python -m py_compile` en backend y `npm run build` en frontend.

## Notas de seguridad

- Nunca commitear `backend/.env`.
- No exponer la API key de Google en el frontend.
- Respetar los terminos de servicio de Google Places y los sitios web a scrapear.
