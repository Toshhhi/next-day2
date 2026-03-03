import Link from "next/link";

async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
}

export default async function TodosPage() {
  // Server Component -> can use async/await directly
  const todos = await getTodos();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todos List</h1>

      <ul>
        {todos.slice(0, 20).map((todo) => (
          // Showing first 20 to avoid rendering 200 items
          <li key={todo.id}>
            <Link href={`/todos/${todo.id}`}>{todo.title}</Link> :{" "}
            {todo.completed ? "DONE" : "NOT DONE"}
          </li>
        ))}
      </ul>
    </div>
  );
}
