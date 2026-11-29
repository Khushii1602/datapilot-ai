# DataPilot AI

Ask questions about your PostgreSQL data in plain English. DataPilot AI uses Gemini to explore database schemas, generate read-only SQL, and explain query results.

## Project links

- **UI preview:** [datapilot-ai-delta.vercel.app](https://datapilot-ai-delta.vercel.app)
- **Source code:** [GitHub repository](https://github.com/Khushii1602/datapilot-ai)

> The Vercel link is a frontend preview. The working AI and database workflow currently runs locally because the PostgreSQL databases are on the developer's machine.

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

**1. Backend** — from the repository root:

```powershell
python -m pip install -r requirements.txt
uvicorn app.api:app --reload
```

**2. Frontend** — open a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173.

Create a private `.env` from `.env.example`. Add your Gemini key and local PostgreSQL settings. Set the allowed origin to `http://localhost:5173`. Never commit secrets.

## Data and safety

- The local Sales and SaaS databases are synthetic demo datasets.
- Database access is read-only; the app is not designed to modify records.
- The Olist evaluation dataset is local-only.
- AI-generated SQL and answers can be imperfect. Verify important results.

## Project structure

- `app/` — API, agent, database access, and tools
- `frontend/` — React application
- `sql/` — database setup and verification scripts
- `tests/` — backend tests
- `eval/` — evaluation cases and reports
- `docs/` — architecture, demo, and setup notes

## Documentation

- [Architecture](docs/architecture.md)
- [Local demo guide](docs/demo.md)
- [Local setup](docs/deployment.md)
- [Portfolio screenshots](docs/portfolio.md)
- [Local MCP guide](docs/mcp.md)

## Acknowledgements

DataPilot AI is developed in this repository, including its project-specific frontend, database setup, demo datasets, configuration, and documentation. It also incorporates work from the open-source [Agentic Data Analyst](https://github.com/doquoc188/Agentic-Data-Analyst) project. Please refer to that upstream repository for its license and required notices.

## License

No separate LICENSE file is included in this repository.