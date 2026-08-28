"use client";

import { useState } from "react";

export default function DemoErrorPage() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error("Intentional demo failure — use Back to home to confirm the session is kept.");
  }

  return (
    <main className="mx-auto grid min-h-[60vh] max-w-2xl place-content-center px-4 py-12 text-center">
      <h1 className="font-display text-3xl font-semibold text-navy-950">Error recovery demo</h1>
      <p className="mt-3 text-navy-700">
        Trigger a client-side render error to preview the recovery screen without breaking production prerendering.
      </p>
      <button type="button" className="btn-primary mx-auto mt-6" onClick={() => setShouldThrow(true)}>
        Trigger demo error
      </button>
    </main>
  );
}
