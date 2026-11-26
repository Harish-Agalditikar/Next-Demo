import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AddToCartButton from "../../components/AddToCartButton";
import ImageGallery from "../../components/ImageGallery";
import PincodeCheck from "../../components/PincodeCheck";
import { getProduct } from "../../lib/products";

const stars = (rating: number) => "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  return { title: product ? `${product.title} | ShopNest` : "Product not found" };
}

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = Number.isInteger(Number(id)) ? await getProduct(Number(id)) : null;

  if (!product) notFound();

  const oldPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <section className="content-card">
      <Link href="/products" className="cart-continue-link">
        ← Back to products
      </Link>

      <div className="detail-layout">
        <ImageGallery images={product.images.length > 0 ? product.images : [product.thumbnail]} title={product.title} />

        <div>
          <span className="shop-product-category">
            {product.category}
            {product.brand && ` · ${product.brand}`}
          </span>
          <h1>{product.title}</h1>

          <div className="detail-rating">
            <span className="stars">{stars(product.rating)}</span> {product.rating.toFixed(1)} · {product.reviews.length}{" "}
            reviews
          </div>

          <div className="detail-price">
            <strong>${product.price}</strong>
            <del>${oldPrice.toFixed(2)}</del>
            <span>{Math.round(product.discountPercentage)}% off</span>
          </div>

          <p className={product.stock > 0 ? "stock-in" : "stock-out"}>
            {product.availabilityStatus} {product.stock > 0 && `(${product.stock} left)`}
          </p>

          <p>{product.description}</p>

          <AddToCartButton
            product={{
              id: product.id,
              title: product.title,
              category: product.category,
              price: product.price,
              thumbnail: product.thumbnail,
              rating: product.rating,
            }}
          />

          <PincodeCheck shippingInformation={product.shippingInformation} />

          <ul className="detail-info">
            <li>🚚 {product.shippingInformation}</li>
            <li>🛡️ {product.warrantyInformation}</li>
            <li>↩️ {product.returnPolicy}</li>
          </ul>
        </div>
      </div>

      <h2 className="reviews-heading">Customer reviews</h2>
      {product.reviews.length === 0 && <p>No reviews yet.</p>}

      {product.reviews.map((review, index) => (
        <article className="review-card" key={index}>
          <div className="order-card-head">
            <strong>{review.reviewerName}</strong>
            <small>{new Date(review.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</small>
          </div>
          <span className="stars">{stars(review.rating)}</span>
          <p>{review.comment}</p>
        </article>
      ))}
    </section>
  );
}

// params needs Suspense, so show Loading until the product is ready
export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Loading product…</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
