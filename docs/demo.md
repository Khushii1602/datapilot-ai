# Demo

## Working local application

The complete DataPilot AI workflow runs locally because its PostgreSQL databases are hosted on the developer's computer.

1. Start the backend from the repository root:

   ```powershell
   uvicorn app.api:app --reload
   ```

2. In a second terminal, start the frontend:

   ```powershell
   cd frontend
   npm run dev
   ```

3. Open http://localhost:5173.
4. Choose **Sales Analytics** or **SaaS Analytics**.
5. Enter a question or choose a suggested example, then click **Ask Agent**.

## Example questions

**Sales**
- What is the total revenue from completed orders?
- Which five products generated the most revenue?
- Show monthly revenue trends.

**SaaS**
- How many active subscriptions are there?
- Which plans have the most subscribers?
- What is the total invoice revenue?

## Public preview

The Vercel site is a UI preview only:

https://datapilot-ai-delta.vercel.app

It cannot access the local API or PostgreSQL databases, so visitors cannot run live queries from the hosted preview.
