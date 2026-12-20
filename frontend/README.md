# Frontend (Next.js)

## Setup

```
npm install
cp .env.example .env      # set NEXT_PUBLIC_API_URL if the backend isn't on port 4000
npm run dev
```

Open http://localhost:3000 (start the backend first).

`NEXT_PUBLIC_API_URL` is baked in at build time, so set it before running `npm run build`.
