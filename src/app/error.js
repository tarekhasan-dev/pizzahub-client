"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-[1216px] flex-col items-center px-5 py-24 text-center">
      <h1 className="font-display text-4xl text-ink">Something went wrong</h1>
      <p className="mt-3 max-w-md text-ink-soft">
        An unexpected error happened. Please try again in a moment.
      </p>
      <button type="button" onClick={() => reset()} className="btn-dark focus-ring mt-8">
        Try again
      </button>
    </section>
  );
}