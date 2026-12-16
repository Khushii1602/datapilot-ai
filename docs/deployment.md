# Setup and hosting

DataPilot AI currently runs its complete AI and database workflow locally. The Vercel site is a frontend preview; it cannot query PostgreSQL running on your computer.

## Local setup

### 1. Backend

From the repository root:

```powershell
python -m pip install -r requirements.txt
uvicorn app.api:app --reload
```

The API runs at http://127.0.0.1:8000.

### 2. Frontend

Open a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173.

### 3. Local environment

Create a private `.env` file from `.env.example` and configure:

- `GOOGLE_API_KEY` — Gemini API key
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` — local PostgreSQL settings
- `ALLOWED_ORIGINS=http://localhost:5173`
- `TRACE_ENABLED=true` (optional)

Keep the Sales and SaaS PostgreSQL databases running locally. Never commit secrets.

## Hosted frontend preview

The frontend preview is available at:

https://datapilot-ai-delta.vercel.app

It demonstrates the interface only. It is not connected to the local API or local PostgreSQL databases, so live AI queries are not available to visitors.

## Backend hosting status

A Render service was created for experimentation, but the local PostgreSQL databases are not hosted there. The Render service is not the working public API for this project. No hosted database migration is currently configured.

## Quick local checks

Open these URLs while the backend is running:

- http://127.0.0.1:8000/health
- http://127.0.0.1:8000/ready
- http://127.0.0.1:8000/databases

Then use the local frontend at http://localhost:5173 and test one Sales and one SaaS question.
