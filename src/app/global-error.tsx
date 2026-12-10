"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#F8F9FF",
          color: "#030303",
          fontFamily: "system-ui, sans-serif",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "34rem", textAlign: "center" }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#0A8F1C",
            }}
          >
            Clotab · Error 500
          </p>
          <h1 style={{ marginTop: "1rem", fontSize: "2rem", lineHeight: 1.1 }}>
            The application could not start.
          </h1>
          <p style={{ marginTop: "1rem", color: "#6B6C80", lineHeight: 1.6 }}>
            An unexpected error occurred while loading the page. Please retry, or contact
            clotabbd@gmail.com if the problem continues.
          </p>
          {error.digest ? (
            <p style={{ marginTop: "0.75rem", fontSize: "0.75rem", color: "#6B6C80" }}>
              Reference: {error.digest}
            </p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.75rem",
              border: 0,
              borderRadius: 999,
              padding: "0.85rem 1.6rem",
              background: "#06FE24",
              color: "#030303",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
