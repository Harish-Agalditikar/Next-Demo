"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Product } from "../lib/products";
import AddToCartButton from "./AddToCartButton";

type Props = {
  query: string;
  category: string;
  firstPage: { products: Product[]; total: number };
};

export default function ProductList({ query, category, firstPage }: Props) {
  const [products, setProducts] = useState(firstPage.products);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const hasMore = products.length < firstPage.total;

  useEffect(() => {
    async function loadMore() {
      setLoading(true);
      setError("");

      try {
        const url = `/api/products?q=${encodeURIComponent(query)}&category=${category}&page=${page + 1}`;
        const response = await fetch(url);
        const data = await response.json();

        setProducts((oldProducts) => [...oldProducts, ...data.products]);
        setPage(page + 1);
      } catch {
        setError("Could not load more products");
      }

      setLoading(false);
    }

    if (!hasMore || loading || error || !bottomRef.current) return;

    // when the div at the bottom is visible, load more products
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) loadMore();
    });
    observer.observe(bottomRef.current);

    return () => observer.disconnect();
  }, [hasMore, loading, error, page, query, category]);

  return (
    <>
      {products.length === 0 && <p>No products found.</p>}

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

              <div className="shop-rating">★ {product.rating.toFixed(1)}</div>

              <div className="shop-price">
                <strong>${product.price}</strong>
              </div>

              <AddToCartButton product={product} />
            </div>
          </article>
        ))}
      </div>

      {error && <p className="form-alert">{error}</p>}

      <div ref={bottomRef} className="load-more">
        {loading && "Loading more products..."}
        {!hasMore && products.length > 0 && `You have seen all ${products.length} products`}
      </div>
    </>
  );
}
