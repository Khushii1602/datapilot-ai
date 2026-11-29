# Release checklist

- [ ] GitHub contains the intended code and no secrets.
- [ ] Frontend builds successfully with `npm run build`.
- [ ] Local PostgreSQL service is running.
- [ ] FastAPI starts successfully.
- [ ] `http://127.0.0.1:8000/health` returns `ok`.
- [ ] `http://127.0.0.1:8000/ready` returns `ready`.
- [ ] `http://127.0.0.1:8000/databases` lists Sales and SaaS.
- [ ] Local frontend loads at `http://localhost:5173`.
- [ ] A Sales question returns a database-backed answer.
- [ ] A SaaS question returns a database-backed answer.

## Public link

- Frontend UI preview: https://datapilot-ai-delta.vercel.app

The hosted site is a UI preview only. The working AI and database workflow currently runs locally. Do not describe the Vercel preview as a fully hosted analytics service.
