import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());

// Lets Express 4 forward errors from async handlers to the error middleware.
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Invalid id" });
    return null;
  }
  return id;
}

app.get("/health", (_req, res) => res.json({ ok: true }));

// List todos, newest first
app.get(
  "/todos",
  wrap(async (_req, res) => {
    const todos = await prisma.todo.findMany({ orderBy: { createdAt: "desc" } });
    res.json(todos);
  })
);

// Create a todo
app.post(
  "/todos",
  wrap(async (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) return res.status(400).json({ error: "Title is required" });

    const todo = await prisma.todo.create({ data: { title } });
    res.status(201).json(todo);
  })
);

// Mark a todo done / not done
app.patch(
  "/todos/:id",
  wrap(async (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;
    if (typeof req.body?.completed !== "boolean") {
      return res.status(400).json({ error: "completed must be true or false" });
    }

    const todo = await prisma.todo.update({
      where: { id },
      data: { completed: req.body.completed },
    });
    res.json(todo);
  })
);

// Delete a todo
app.delete(
  "/todos/:id",
  wrap(async (req, res) => {
    const id = parseId(req, res);
    if (id === null) return;

    await prisma.todo.delete({ where: { id } });
    res.status(204).end();
  })
);

// Error handler
app.use((err, _req, res, _next) => {
  if (err?.code === "P2025") return res.status(404).json({ error: "Todo not found" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const server = app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});
