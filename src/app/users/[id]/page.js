import { notFound } from "next/navigation";

async function getUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }
  //   console.log(res.json());

  return res.json();
}

export default async function UserDetailsPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) {
    return notFound();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
    </div>
  );
}
