import { notFound } from "next/navigation";

async function getTodo(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = await res.json();

  // Safety check (API returns {} for invalid IDs sometimes)
  if (!data.id) return null;

  return data;
}

export default async function TodoDetailsPage({ params }) {
  const { id } = await params;

  const todo = await getTodo(id);

  if (!todo) {
    return notFound();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Details</h1>

      <p>
        <strong>Title:</strong> {todo.title}
      </p>

      <p>
        <strong>Status:</strong> {todo.completed ? "Completed" : "Pending"}
      </p>

      <p>
        <strong>User ID:</strong> {todo.userId}
      </p>
    </div>
  );
}
