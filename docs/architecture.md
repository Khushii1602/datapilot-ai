# Architecture

DataPilot AI turns a natural-language question into a read-only database query and a plain-English answer.

## Request flow

```text
User
 ↓
React + Vite frontend (Vercel)
 ↓
FastAPI backend (Render)
 ↓
Gemini agent + Python tools
 ↓
PostgreSQL (Sales or SaaS)
 ↓
Answer returned to the frontend
```

## Main components

| Component | Responsibility |
|---|---|
| React frontend | Dataset selection, question input, and answer display |
| FastAPI | API endpoints and request validation |
| Gemini | Chooses tools, helps generate SQL, and explains results |
| Python tools | Discover schemas and execute approved queries |
| PostgreSQL | Stores the Sales and SaaS demo data |

## Safety

- The hosted demo uses a restricted database role.
- Queries are intended for read-only analytics.
- SQL validation and PostgreSQL permissions help prevent data changes.
- Secrets stay in backend environment variables.
- The hosted Sales and SaaS datasets are synthetic.

## API endpoints

| Endpoint | Purpose |
|---|---|
| `GET /health` | Confirms the API process is running |
| `GET /ready` | Checks required configuration |
| `GET /databases` | Lists public demo datasets |
| `POST /query` | Runs an analytical question |

The local MCP server is a separate interface that reuses the safe database tools. The web application does not depend on MCP.
