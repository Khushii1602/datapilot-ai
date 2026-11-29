# Deployment

DataPilot AI is split into a frontend and a backend.

## Live services

| Service | URL |
|---|---|
| Frontend (Vercel) | https://datapilot-ai-delta.vercel.app |
| Backend (Render) | https://datapilot-ai-gdcm.onrender.com |
| Health | https://datapilot-ai-gdcm.onrender.com/health |
| Readiness | https://datapilot-ai-gdcm.onrender.com/ready |
| Datasets | https://datapilot-ai-gdcm.onrender.com/databases |

## Render backend

The Render service uses the repository root.

- Runtime: Python
- Build: `pip install -r requirements.txt`
- Start: `uvicorn app.api:app --host 0.0.0.0 --port $PORT`
- Health check: `/health`

Set these variables privately in Render:

- `GOOGLE_API_KEY`
- `DATABASE_SALES_URL`
- `DATABASE_SAAS_URL`
- `ALLOWED_ORIGINS=https://datapilot-ai-delta.vercel.app`
- `TRACE_ENABLED=false`

The database URLs must use the restricted, read-only application role. Never put secrets in GitHub or Vercel.

After changing backend environment variables, save the changes and deploy/restart the Render service.

## Vercel frontend

- Repository: `Khushii1602/datapilot-ai`
- Root directory: `frontend`
- Framework: Vite
- Install: `npm ci`
- Build: `npm run build`
- Output: `dist`

Set this public frontend variable in Vercel:

```text
VITE_API_BASE_URL=https://datapilot-ai-gdcm.onrender.com
```

Redeploy Vercel after changing this variable because Vite embeds it during the build.

## Local development

Backend:

```powershell
python -m pip install -r requirements.txt
uvicorn app.api:app --reload
```

Frontend, in a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Configure local secrets and database settings in an ignored `.env` file.

## Quick checks

Open the health, readiness, and datasets links above. Then load the Vercel site, confirm both datasets appear, and submit one test question for each dataset.

**Note:** `/ready` checks configuration, not live database connectivity or Gemini quota. Render free services may take time to wake after inactivity.
