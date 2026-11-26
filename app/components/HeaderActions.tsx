"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartItems } from "../lib/cart-store";
import { useShopStore, useUser } from "../lib/shop-store";

export default function HeaderActions() {
  const router = useRouter();
  const items = useCartItems();
  const user = useUser();
  const logout = useShopStore((state) => state.logout);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <>
      <Link href="/cart">
        Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </Link>

      {user ? (
        <>
          <Link href="/orders">Orders</Link>
          <button type="button" className="nav-button" onClick={handleLogout}>
            Logout ({user})
          </button>
        </>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </>
  );
}
