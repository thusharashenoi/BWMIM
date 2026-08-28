"use client";

export default function DemoErrorPage() {
  throw new Error("Intentional demo failure — use Back to home to confirm the session is kept.");
}
