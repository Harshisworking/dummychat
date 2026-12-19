import { prisma } from "@/lib/prisma";
import { addTodo, deleteTodo, toggleTodo } from "./actions";

// Always read fresh data from the database.
export const dynamic = "force-dynamic";

export default async function Home() {
  const todos = await prisma.todo.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main>
      <h1>To-do list</h1>

      <form action={addTodo} className="add">
        <input name="title" placeholder="What needs doing?" required autoFocus />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">Nothing here yet. Add your first task above.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <form action={toggleTodo.bind(null, todo.id, !todo.completed)}>
                <button type="submit" className="check" aria-label="Toggle done">
                  {todo.completed ? "✓" : ""}
                </button>
              </form>
              <span>{todo.title}</span>
              <form action={deleteTodo.bind(null, todo.id)}>
                <button type="submit" className="delete">Delete</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
