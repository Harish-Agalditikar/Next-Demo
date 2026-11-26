import Link from "next/link";

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  return (
    <section className="auth-card success-card">
      <div className="success-icon">✓</div>
      <h1>Order placed!</h1>
      <p>Thank you for shopping with ShopNest.</p>
      {id && (
        <p>
          Your order id is <strong>{id}</strong>
        </p>
      )}
      <Link href="/orders" className="form-submit form-link">
        View my orders
      </Link>
      <Link href="/" className="form-submit form-link home-button">
        Go to home
      </Link>
    </section>
  );
}
