import Link from "next/link";

export default function NotFound() {
  return (
    <section className="content-card">
      <h1>Page not found</h1>
      <Link href="/products">Back to products</Link>
    </section>
  );
}
