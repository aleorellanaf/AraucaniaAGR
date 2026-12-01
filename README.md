[AraucaniaAGR]]👉🏻👉🏻👉🏻 (https://aleorellanaf.github.io/AraucaniaAGR/frontend/)

# AraucaníaAGR

Plataforma Offline-First para productores y agrónomos de La Araucanía (PWA + API FastAPI + SQL Server).

## Estructura
- `frontend/` — PWA (index.html, css/, js/, sw.js, manifest.json, img/logo.png)
- `backend/` — API REST (FastAPI + pyodbc)
- `database/` — esquema SQL Server (`schema.sql`, pendiente)
- `tests/` — pruebas con pytest

## Ejecutar
```bash
docker compose up --build
# Frontend: http://localhost:8080   API: http://localhost:8000/docs
```
Solo frontend, sin Docker: `cd frontend && python -m http.server 8080`

## Pruebas
```bash
pip install -r backend/requirements.txt
pytest tests
```

## Pendiente
- `database/schema.sql` (9 tablas + datos semilla) y `tests/casos_dosis.json`
- Autenticación real (hoy el login es solo de demostración)
- Reemplazar el CDN de Tailwind por una compilación local para uso 100 % offline
