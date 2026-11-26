"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

type PincodeForm = { pincode: string };

export default function PincodeCheck({ shippingInformation }: { shippingInformation: string }) {
  const [message, setMessage] = useState("");
  const [available, setAvailable] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PincodeForm>();

  function getDeliveryDate(days: number) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toDateString();
  }

  async function onSubmit(values: PincodeForm) {
    setMessage("");

    try {
      const response = await fetch(`/api/pincode/${values.pincode}`);
      const data = await response.json();

      if (!response.ok) {
        setAvailable(false);
        setMessage(data.error);
        return;
      }

      if (!data.deliveryAvailable) {
        setAvailable(false);
        setMessage(`Sorry, we do not deliver to ${data.place} yet.`);
        return;
      }

      const days = shippingInformation.match(/\d+/g);
      const lastDay = days ? Number(days[days.length - 1]) : 5;

      setAvailable(true);
      setMessage(`Delivery available in ${data.place}. Expected by ${getDeliveryDate(lastDay + 1)}.`);
    } catch {
      setAvailable(false);
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="pincode-box">
      <strong>Check delivery</strong>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <input
          placeholder="Enter 6 digit pincode"
          maxLength={6}
          {...register("pincode", {
            required: "Enter your pincode",
            pattern: { value: /^\d{6}$/, message: "Pincode must be 6 digits" },
          })}
        />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Checking..." : "Check"}
        </button>
      </form>

      {errors.pincode && <span className="form-error">{errors.pincode.message}</span>}
      {message && <p className={available ? "pincode-ok" : "pincode-error"}>{message}</p>}
    </div>
  );
}
