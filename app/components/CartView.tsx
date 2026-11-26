"use client";

import Link from "next/link";
import { useCartItems, useCartStore } from "../lib/cart-store";

export default function CartView() {
  const items = useCartItems();
  const { add, decrease, remove } = useCartStore();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <div>
          <span className="cart-eyebrow">YOUR SHOPPING BAG</span>
          <h1>Shopping Cart</h1>
          <p>You have {totalItems} items in your cart</p>
        </div>

        <div className="cart-heading-icon">🛍️</div>
      </div>

      <div className="cart-layout">
        <div className="cart-items-panel">
          <div className="cart-panel-heading">
            <h2>Your Items</h2>
            <span>{items.length} products</span>
          </div>

          {items.length === 0 && <p className="cart-empty">Your cart is empty.</p>}

          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-product-image">
                <img src={item.thumbnail} alt={item.title} />
              </div>

              <div className="cart-product-details">
                <span className="cart-product-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>${item.price} each</p>
              </div>

              <div className="cart-item-actions">
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <div className="quantity-control">
                  <button type="button" onClick={() => decrease(item.id)}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => add(item)}>+</button>
                </div>
                <button type="button" className="cart-remove-button" onClick={() => remove(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <Link href="/products" className="cart-continue-link">
            ← Continue shopping
          </Link>
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>FREE</span>
          </div>

          <div className="summary-divider" />

          <div className="summary-row summary-total">
            <strong>Total</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>

          {items.length > 0 ? (
            <Link href="/checkout" className="cart-checkout-button">
              Proceed to Checkout →
            </Link>
          ) : (
            <button type="button" className="cart-checkout-button" disabled>
              Proceed to Checkout →
            </button>
          )}

          <div className="cart-trust-note">🔒 Secure checkout experience</div>
        </aside>
      </div>
    </section>
  );
}
