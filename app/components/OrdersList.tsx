"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRequireLogin } from "../lib/use-require-login";
import type { Order } from "../lib/shop-store";

export default function OrdersList() {
  const user = useRequireLogin();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    fetch(`/api/orders?user=${encodeURIComponent(user)}`)
      .then((response) => response.json())
      .then((data) => {
        setOrders(data.orders);
        setLoading(false);
      });
  }, [user]);

  if (!user || loading) return <p>Loading...</p>;

  return (
    <section className="content-card">
      <h1>My Orders</h1>

      {orders.length === 0 && (
        <p>
          You have not placed any orders yet. <Link href="/products">Start shopping</Link>
        </p>
      )}

      {orders.map((order) => (
        <article className="order-card" key={order.id}>
          <div className="order-card-head">
            <strong>{order.id}</strong>
            <span className="order-status">PLACED</span>
          </div>
          <small>{new Date(order.placedAt).toLocaleString()}</small>

          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <span>
                  {item.title} × {item.quantity}
                </span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </li>
            ))}
          </ul>

          <div className="order-card-foot">
            <span>
              Deliver to {order.address.fullName}, {order.address.city} · {order.paymentMethod}
            </span>
            <strong>Total ${order.total.toFixed(2)}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
