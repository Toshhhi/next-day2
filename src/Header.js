"use client"; // so that we can use client hooks

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname(); // Gives current route like "/users"

  return (
    <header style={{ padding: "15px", background: "pink" }}>
      <nav>
        <Link
          href="/"
          style={{
            marginRight: "15px",
            fontWeight: pathname === "/" ? "bold" : "normal",
          }}
        >
          Home
        </Link>

        <Link
          href="/users"
          style={{
            marginRight: "15px",
            fontWeight: pathname.startsWith("/users") ? "bold" : "normal",
          }}
        >
          Users
        </Link>

        <Link
          href="/todos"
          style={{
            fontWeight: pathname.startsWith("/todos") ? "bold" : "normal",
          }}
        >
          Todos
        </Link>
      </nav>
    </header>
  );
}
