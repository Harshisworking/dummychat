# Backend (Express + Prisma + Postgres)

## Setup

```
npm install
cp .env.example .env      # then set DATABASE_URL
npx prisma db push        # creates the Todo table and generates the client
npm run dev
```

The API runs on http://localhost:4000

## Endpoints

| Method | Path         | Body                    | Description        |
| ------ | ------------ | ----------------------- | ------------------ |
| GET    | /health      |                         | Health check       |
| GET    | /todos       |                         | List all todos     |
| POST   | /todos       | `{ "title": "..." }`    | Create a todo      |
| PATCH  | /todos/:id   | `{ "completed": true }` | Mark done / undone |
| DELETE | /todos/:id   |                         | Delete a todo      |

## Deploying

Run `npm run build` (generates the Prisma client), then `npm start`.
Set `DATABASE_URL`, `PORT` and `FRONTEND_URL` as environment variables.
