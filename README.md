# Next.js User & Todos App

This project is built using **Next.js App Router (JavaScript)**.

It demonstrates dynamic routing, nested routing, server-side data fetching, layouts, error handling, loading UI, and 404 handling.

---

## 📌 Features Implemented

### 1️⃣ User Listing Page

- Route: `/users`
- Fetches users from:
  https://jsonplaceholder.typicode.com/users
- Displays:
  - User Name
  - Email
- Each user links to their detail page.

---

### 2️⃣ Dynamic User Details Page

- Route: `/users/[id]`
- Fetches single user from:
  https://jsonplaceholder.typicode.com/users/[id]
- Displays:
  - Name
  - Username
  - Email
  - Phone
  - Website
  - Address
  - Company

---

### 3️⃣ User Todos on Details Page

- Fetches todos from:
  https://jsonplaceholder.typicode.com/users/[id]/todos
- Displays all todos of that specific user.
- Shows completion status (Completed / Pending).

---

### 4️⃣ Todos Listing Page

- Route: `/todos`
- Fetches todos from:
  https://jsonplaceholder.typicode.com/todos
- Displays list of todos.
- Each todo links to its detail page.

---

### 5️⃣ Dynamic Todo Details Page

- Route: `/todos/[id]`
- Fetches single todo from:
  https://jsonplaceholder.typicode.com/todos/[id]
- Displays:
  - Title
  - Completion Status
  - User ID

---

### 6️⃣ Common Header & Footer

- Header and Footer components created in `/components`
- Integrated globally using `layout.js`
- Appears on all pages.

---

### 7️⃣ Active Menu Highlighting

- Used `usePathname` from `next/navigation`
- Active route is highlighted in the header navigation.

---

### 8️⃣ Loading UI

- Implemented `loading.js`
- Displays loading state automatically while data is being fetched.

---

### 9️⃣ Error Handling

- Implemented `error.js`
- Acts as an Error Boundary.
- Displays fallback UI when any server error occurs.
- Includes retry functionality.

---

### 🔟 404 Not Found Page

- Implemented `not-found.js`
- Displays custom 404 page for:
  - Invalid routes
  - Invalid dynamic IDs
  - Manually triggered `notFound()`

---

## 🧠 Concepts Used

- Next.js App Router
- File-based Routing
- Dynamic Routing (`[id]`)
- Nested Routing
- Server Components
- Async Data Fetching
- Route-level Loading
- Route-level Error Boundaries
- Custom 404 Handling
- Layouts
- Client Components (`usePathname`)

---

## 🚀 How to Run the Project

```bash
npm install
npm run dev
```
