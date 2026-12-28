"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

// This file replaces the root layout when it fails, so it must render
// its own <html> and <body> tags and cannot use the global stylesheet.
// The colors below match the site theme from globals.css.
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Log the error so it can be inspected in the browser console
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          padding: "16px",
          textAlign: "center",
          backgroundColor: "#fff8f5",
          color: "#14213d",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ fontSize: "48px", color: "#9f1239", margin: 0 }}>
          Something went wrong
        </h1>
        <p style={{ maxWidth: "28rem", color: "#5b6478", margin: 0 }}>
          An unexpected error occurred. Please try again.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            padding: "8px 24px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#9f1239",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
