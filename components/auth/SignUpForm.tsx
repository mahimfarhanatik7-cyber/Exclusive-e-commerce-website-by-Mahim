"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { signUpSchema, type SignUpValues } from "@/lib/validation";
import { useAuth } from "@/store/auth";
import { useToast } from "@/store/toast";
import Field from "./Field";

export default function SignUpForm() {
  const router = useRouter();
  const signUp = useAuth((s) => s.signUp);
  const showToast = useToast((s) => s.show);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({ resolver: zodResolver(signUpSchema) });

  const onSubmit = async (values: SignUpValues) => {
    setServerError("");
    const result = await signUp(values);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    showToast("Account created successfully");
    router.push("/");
  };

  return (
    <div>
      <h1 className="font-heading text-[28px] leading-[30px] font-medium tracking-[0.04em] sm:text-[36px]">
        Create an account
      </h1>
      <p className="text-title-16 mt-[26px]">Enter your details below</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-12 flex flex-col gap-[39px]"
      >
        <Field
          placeholder="Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Field
          placeholder="Email or Phone Number"
          autoComplete="username"
          error={errors.contact?.message}
          {...register("contact")}
        />
        <Field
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />

        {serverError && (
          <p role="alert" className="text-title-14 -mt-4 text-red">
            {serverError}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="text-title-16 h-14 w-full rounded bg-red font-medium text-text-light transition hover:bg-red-hover disabled:opacity-60"
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() =>
              showToast("Google sign-up is not available in this demo")
            }
            className="text-title-16 mt-4 flex h-14 w-full items-center justify-center gap-4 rounded border border-black/40 transition hover:bg-secondary"
          >
            <FcGoogle size={24} />
            Sign up with Google
          </button>
        </div>
      </form>

      <p className="text-title-16 mt-8 flex justify-center gap-6 text-black/70">
        Already have account?
        <Link
          href="/login"
          className="border-b border-black/50 font-medium text-black"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}