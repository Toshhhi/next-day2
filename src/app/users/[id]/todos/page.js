import { notFound } from "next/navigation";

async function getUserTodos(id) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}/todos`,
    { cache: "no-store" },
  );

  if (!res.ok) return null;

  return res.json();
}

export default async function UserTodosPage({ params }) {
  const { id } = await params;
  const todos = await getUserTodos(id);

  if (!todos) {
    return notFound();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Todos</h1>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title} — {todo.completed ? "Done!" : "Not Done!"}
          </li>
        ))}
      </ul>
    </div>
  );
}
