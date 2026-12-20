"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

async function request(path: string, options?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setTodos(await request("/todos"));
      setError("");
    } catch {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Run an API call, then refresh the list.
  async function run(action: () => Promise<unknown>) {
    try {
      await action();
      await load();
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    setTitle("");
    run(() => request("/todos", { method: "POST", body: JSON.stringify({ title: value }) }));
  }

  function handleToggle(todo: Todo) {
    run(() =>
      request(`/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !todo.completed }),
      })
    );
  }

  function handleDelete(id: number) {
    run(() => request(`/todos/${id}`, { method: "DELETE" }));
  }

  return (
    <main>
      <h1>To-do list</h1>

      <form onSubmit={handleAdd} className="add">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          autoFocus
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="empty">Loading…</p>
      ) : todos.length === 0 && !error ? (
        <p className="empty">Nothing here yet. Add your first task above.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <button
                type="button"
                className="check"
                aria-label="Toggle done"
                onClick={() => handleToggle(todo)}
              >
                {todo.completed ? "✓" : ""}
              </button>
              <span>{todo.title}</span>
              <button type="button" className="delete" onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
