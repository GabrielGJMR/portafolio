# Portafolio de Gabriel Murillo

Portafolio full-stack: React + Vite en el frontend, FastAPI (como función serverless de Vercel) en el backend, PostgreSQL (Neon) con SQLAlchemy + Alembic. Panel admin privado en `/admin`.

## Estructura

- `frontend/` — React + Vite + Tailwind CSS v4.
- `backend/` — API FastAPI (modelos, rutas, migraciones Alembic).
- `api/index.py` — entrypoint que Vercel usa para desplegar el backend como función serverless.
- `vercel.json` — build del frontend + rewrites hacia la función de `api/`.

## Desarrollo local

### Backend

```bash
cd backend
python -m venv .venv
.venv/Scripts/activate      # Windows
pip install -r requirements.txt
cp .env.example .env         # completar DATABASE_URL, JWT_SECRET, ADMIN_*
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend corre en `http://localhost:5173` y reenvía `/api/*` al backend en `http://localhost:8000` (ver `vite.config.ts`).

## Variables de entorno

Ver `backend/.env.example` y `frontend/.env.example`. Nunca se suben valores reales: solo plantillas.

## Estado del proyecto

Este README se amplía en cada etapa (base de datos, autenticación, CRUD de proyectos, panel admin y despliegue en Vercel con Neon).
