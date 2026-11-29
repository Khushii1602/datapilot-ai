# DataPilot AI

Ask questions about your data in plain English. DataPilot AI uses Gemini to explore a PostgreSQL database, generate read-only SQL, and explain the results.

## Live links

- **Frontend:** [datapilot-ai-delta.vercel.app](https://datapilot-ai-delta.vercel.app)
- **Backend:** [datapilot-ai-gdcm.onrender.com](https://datapilot-ai-gdcm.onrender.com)
- **API health:** [Check status](https://datapilot-ai-gdcm.onrender.com/health)
- **API readiness:** [Check configuration](https://datapilot-ai-gdcm.onrender.com/ready)
- **Datasets API:** [View available datasets](https://datapilot-ai-gdcm.onrender.com/databases)

![DataPilot AI dashboard](docs/assets/web-overview.png)

## Features

- Ask business questions in natural language.
- Explore Sales and SaaS datasets.
- Generate and run guarded, read-only SQL.
- Discover database tables and relationships.
- Get clear answers based on query results.
- Switch between light and dark themes.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI |
| AI | Google Gemini, LangChain tools |
| Database | PostgreSQL |
| Hosting | Vercel, Render |

## How it works

1. Choose Sales Analytics or SaaS Analytics.
2. Ask a question.
3. The backend explores the schema and prepares SQL.
4. PostgreSQL runs the query with read-only permissions.
5. Gemini explains the returned results.

```text
React frontend → FastAPI backend → Gemini + safe tools → PostgreSQL
```

## Run locally

**Backend** (from the repository root):

```powershell
python -m pip install -r requirements.txt
uvicorn app.api:app --reload
```

**Frontend** (in a second terminal):

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173.

Create a private `.env` from `.env.example` and configure the Gemini key, database connection, and allowed frontend origin. Never commit secrets. The frontend only needs `VITE_API_BASE_URL`; do not put API keys or database passwords in frontend variables.

## Data and safety

- The hosted Sales and SaaS examples use synthetic data.
- Database access is read-only; the app is not designed to modify records.
- The local Olist evaluation dataset is separate from the hosted demo.
- AI-generated SQL and answers can be imperfect. Verify important results.

## Project structure

- `app/` — API, agent, database access, and tools
- `frontend/` — React application
- `sql/` — database setup and verification scripts
- `tests/` — backend tests
- `eval/` — evaluation cases and reports
- `docs/` — architecture, demo, and deployment notes

## Useful documentation

- [Architecture](docs/architecture.md)
- [Demo walkthrough](docs/demo.md)
- [Deployment](docs/deployment.md)
- [Portfolio screenshots](docs/portfolio.md)
- [Local MCP guide](docs/mcp.md)

## Attribution

This project builds on the open-source [Agentic Data Analyst](https://github.com/doquoc188/Agentic-Data-Analyst) project. See the original repository for its license and attribution details.

## License

No LICENSE file is currently included in this repository.
