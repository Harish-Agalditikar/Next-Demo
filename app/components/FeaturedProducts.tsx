import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import { getProducts } from "../lib/products";

export default async function FeaturedProducts() {
  const products = (await getProducts({ limit: 4 })).products;

  return (
    <div className="shop-product-grid">
      {products.map((product) => (
        <article className="shop-product-card" key={product.id}>
          <Link href={`/products/${product.id}`} className="shop-product-image">
            <img src={product.thumbnail} alt={product.title} loading="lazy" />
          </Link>

          <div className="shop-product-info">
            <span className="shop-product-category">{product.category}</span>
            <h3>
              <Link href={`/products/${product.id}`}>{product.title}</Link>
            </h3>

            <div className="shop-rating">
              <span>★</span> {product.rating.toFixed(1)}
              <small> · Customer rating</small>
            </div>

            <div className="shop-price">
              <strong>${product.price}</strong>
            </div>

            <AddToCartButton product={product} />
          </div>
        </article>
      ))}
    </div>
  );
}
