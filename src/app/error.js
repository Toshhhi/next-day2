"use client"; // error boundaries require client side

export default function Error({ error, reset }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Something went wrong</h2>

      <p>{error.message}</p>

      <button 
        onClick={() => reset()}
        style={{ marginTop: "10px" }}
      >
        Try Again
      </button>
    </div>
  );
}