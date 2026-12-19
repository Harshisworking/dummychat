# To-do app

Next.js (App Router) + Prisma + Postgres.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create your env file and set `DATABASE_URL` to your Postgres database:
   ```
   cp .env.example .env
   ```
3. Create the table:
   ```
   npx prisma db push
   ```
4. Start the app:
   ```
   npm run dev
   ```
   Open http://localhost:3000

## Quick local Postgres (optional)

```
docker run --name todo-pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=todo_app -p 5432:5432 -d postgres:16
```
