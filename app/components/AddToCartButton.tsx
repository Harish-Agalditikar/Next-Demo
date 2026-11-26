"use client";

import { useCartItems, useCartStore } from "../lib/cart-store";
import type { Product } from "../lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const items = useCartItems();
  const { add, decrease } = useCartStore();

  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0;

  if (quantity === 0) {
    return (
      <button type="button" className="shop-add-btn" onClick={() => add(product)}>
        + Add to cart
      </button>
    );
  }

  return (
    <div className="card-qty">
      <button type="button" onClick={() => decrease(product.id)} aria-label="Remove one from cart">
        −
      </button>
      <span>{quantity} in cart</span>
      <button type="button" onClick={() => add(product)} aria-label="Add one more to cart">
        +
      </button>
    </div>
  );
}
