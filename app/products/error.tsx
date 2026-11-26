"use client";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="content-card">
      <h1>Something went wrong</h1>
      <p>We couldn&apos;t load the products.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </section>
  );
}
