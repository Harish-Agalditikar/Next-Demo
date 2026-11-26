"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useCartItems, useCartStore } from "../lib/cart-store";
import { useAddresses, useShopStore, type AddressInput } from "../lib/shop-store";
import { useRequireLogin } from "../lib/use-require-login";

type OrderValues = { addressId: string; paymentMethod: string };

const paymentMethods = [
  { value: "COD", label: "Cash on delivery" },
  { value: "UPI", label: "UPI (demo)" },
  { value: "CARD", label: "Card (demo)" },
];

const addressFields = [
  { name: "fullName", label: "Full name", rules: { required: "Enter your full name" } },
  {
    name: "phone",
    label: "Phone (10 digits)",
    rules: { required: "Enter your phone", pattern: { value: /^\d{10}$/, message: "Phone must be 10 digits" } },
  },
  { name: "street", label: "Street address", rules: { required: "Enter your street address" } },
  { name: "city", label: "City", rules: { required: "Enter your city" } },
  {
    name: "pincode",
    label: "Pincode (6 digits)",
    rules: { required: "Enter your pincode", pattern: { value: /^\d{6}$/, message: "Pincode must be 6 digits" } },
  },
] as const;

export default function CheckoutForm() {
  const router = useRouter();
  const user = useRequireLogin();
  const items = useCartItems();
  const addresses = useAddresses();
  const clearCart = useCartStore((state) => state.clear);
  const { addAddress } = useShopStore();
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState("");

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const orderForm = useForm<OrderValues>({ defaultValues: { addressId: "", paymentMethod: "COD" } });

  useEffect(() => {
    if (addresses.length > 0 && !orderForm.getValues("addressId")) {
      orderForm.setValue("addressId", addresses[0].id);
    }
  }, [addresses, orderForm]);

  const addressForm = useForm<AddressInput>();

  function onSaveAddress(values: AddressInput) {
    const address = addAddress(values);
    orderForm.setValue("addressId", address.id, { shouldValidate: true });
    addressForm.reset();
    setShowAddressForm(false);
  }

  async function onPlaceOrder(values: OrderValues) {
    const address = addresses.find((a) => a.id === values.addressId);
    if (!address) return;

    setError("");

    try {
      // save the order with a POST call
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, address, paymentMethod: values.paymentMethod, items }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      setPlaced(true);
      clearCart();
      router.push(`/order-success?id=${data.order.id}`);
    } catch {
      setError("Could not place the order. Please try again.");
    }
  }

  if (!user) return <p>Loading…</p>;

  if (items.length === 0 && !placed) {
    return (
      <section className="auth-card">
        <h1>Your cart is empty</h1>
        <p>Add some products before checking out.</p>
        <Link href="/products" className="form-submit form-link">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <div>
          <span className="cart-eyebrow">ALMOST THERE</span>
          <h1>Checkout</h1>
          <p>Choose where to deliver and how to pay.</p>
        </div>
        <div className="cart-heading-icon">📦</div>
      </div>

      <div className="cart-layout">
        <div className="cart-items-panel">
          <div className="cart-panel-heading">
            <h2>Delivery address</h2>
            <button type="button" className="auth-switch" onClick={() => setShowAddressForm(!showAddressForm)}>
              {showAddressForm ? "Cancel" : "+ Add new address"}
            </button>
          </div>

          {addresses.length === 0 && !showAddressForm && (
            <p className="cart-empty">No saved addresses yet. Add one to continue.</p>
          )}

          <form id="order-form" onSubmit={orderForm.handleSubmit(onPlaceOrder)}>
            <div className="address-list">
              {addresses.map((address) => (
                <label className="address-card" key={address.id}>
                  <input
                    type="radio"
                    value={address.id}
                    {...orderForm.register("addressId", { required: "Please select an address" })}
                  />
                  <span>
                    <strong>{address.fullName}</strong> · {address.phone}
                    <br />
                    {address.street}, {address.city} - {address.pincode}
                  </span>
                </label>
              ))}
            </div>
            {orderForm.formState.errors.addressId && (
              <span className="form-error">{orderForm.formState.errors.addressId.message}</span>
            )}

            <h2 className="checkout-subheading">Payment method</h2>
            <div className="payment-options">
              {paymentMethods.map((method) => (
                <label className="address-card" key={method.value}>
                  <input type="radio" value={method.value} {...orderForm.register("paymentMethod")} />
                  <span>{method.label}</span>
                </label>
              ))}
            </div>
          </form>

          {showAddressForm && (
            <form className="address-form" onSubmit={addressForm.handleSubmit(onSaveAddress)} noValidate>
              <h2 className="checkout-subheading">New address</h2>

              {addressFields.map((field) => (
                <label className="form-field" key={field.name}>
                  {field.label}
                  <input {...addressForm.register(field.name, field.rules)} />
                  {addressForm.formState.errors[field.name] && (
                    <span className="form-error">{addressForm.formState.errors[field.name]?.message}</span>
                  )}
                </label>
              ))}

              <button type="submit" className="form-submit">
                Save address
              </button>
            </form>
          )}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          {items.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <div className="summary-divider" />

          <div className="summary-row summary-total">
            <strong>Total</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>

          {error && <p className="form-alert">{error}</p>}

          <button
            type="submit"
            form="order-form"
            className="cart-checkout-button"
            disabled={orderForm.formState.isSubmitting}
          >
            {orderForm.formState.isSubmitting ? "Placing order..." : "Place order →"}
          </button>
        </aside>
      </div>
    </section>
  );
}
