# Release checklist

Use this short checklist after changing the application or deployment.

- [ ] GitHub contains the intended code and no secrets.
- [ ] Frontend builds successfully with `npm run build`.
- [ ] Backend starts successfully on Render.
- [ ] `/health` returns `ok`.
- [ ] `/ready` returns `ready`.
- [ ] `/databases` lists Sales and SaaS.
- [ ] Vercel loads both dataset options.
- [ ] A Sales question returns a database-backed answer.
- [ ] A SaaS question returns a database-backed answer.
- [ ] CORS allows the exact Vercel production origin.
- [ ] Error messages do not expose secrets or raw server diagnostics.

## Production URLs

- Frontend: https://datapilot-ai-delta.vercel.app
- Backend: https://datapilot-ai-gdcm.onrender.com

The hosted demo uses synthetic data and read-only database access. A successful readiness check confirms configuration only; it does not guarantee database connectivity or available model quota.
