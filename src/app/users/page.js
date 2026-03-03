import Link from "next/link";

async function getUsers() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    { cache: "no-store" }, // no store forces fresh data on every request
  );

  if (!res.ok) {
    throw new Error("Failed to fetch the data!");
  }

  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  // dynamic route
  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: "15px" }}>
            <Link href={`/users/${user.id}`}>
              {" "}
              <strong>{user.name}</strong>
            </Link>
            <div>{user.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
