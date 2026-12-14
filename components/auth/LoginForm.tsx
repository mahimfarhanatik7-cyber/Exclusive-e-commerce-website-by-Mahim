"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginValues } from "@/lib/validation";
import { useAuth } from "@/store/auth";
import { useToast } from "@/store/toast";
import Field from "./Field";

export default function LoginForm() {
  const router = useRouter();
  const logIn = useAuth((s) => s.logIn);
  const showToast = useToast((s) => s.show);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    setServerError("");
    const result = await logIn(values.contact, values.password);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    showToast("Logged in successfully");
    router.push("/");
  };

  return (
    <div>
      <h1 className="font-heading text-[28px] leading-[30px] font-medium tracking-[0.04em] sm:text-[36px]">
        Log in to Exclusive
      </h1>
      <p className="text-title-16 mt-[26px]">Enter your details below</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-12 flex flex-col gap-[39px]"
      >
        <Field
          placeholder="Email or Phone Number"
          autoComplete="username"
          error={errors.contact?.message}
          {...register("contact")}
        />
        <Field
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />

        {serverError && (
          <p role="alert" className="text-title-14 -mt-4 text-red">
            {serverError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="text-title-16 h-14 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover disabled:opacity-60"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() =>
              showToast("Password reset is not available in this demo")
            }
            className="text-title-16 text-red transition hover:text-red-hover"
          >
            Forget Password?
          </button>
        </div>
      </form>
    </div>
  );
}