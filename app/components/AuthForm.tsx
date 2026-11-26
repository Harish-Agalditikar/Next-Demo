"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useShopStore } from "../lib/shop-store";

type LoginValues = { username: string; password: string };

export default function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useShopStore((state) => state.login);

  const next = searchParams.get("next");
  const redirectTo = next && next.startsWith("/") && !next.startsWith("//") ? next : "/products";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>();

  // any username and password works
  function onSubmit(values: LoginValues) {
    login(values.username.trim());
    router.push(redirectTo);
  }

  return (
    <section className="auth-card">
      <h1>Welcome back</h1>
      <p>Log in with any username and password.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="form-field">
          Username
          <input
            {...register("username", { validate: (value) => value.trim() !== "" || "Enter a username" })}
            autoComplete="username"
          />
          {errors.username && <span className="form-error">{errors.username.message}</span>}
        </label>

        <label className="form-field">
          Password
          <input
            type="password"
            {...register("password", { required: "Enter a password" })}
            autoComplete="current-password"
          />
          {errors.password && <span className="form-error">{errors.password.message}</span>}
        </label>

        <button type="submit" className="form-submit">
          Log in
        </button>
      </form>
    </section>
  );
}
