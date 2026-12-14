"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <div className="w-full max-w-[217px]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex h-12 w-full items-center gap-2 rounded border-[1.5px] border-text-light pr-3 pl-4"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("idle");
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="text-title-14 min-w-0 flex-1 truncate bg-transparent text-text-light outline-none placeholder:text-text-light/40 wide:text-title-16"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="shrink-0 text-text-light"
        >
          <FiSend size={24} />
        </button>
      </form>

      {status === "error" && (
        <p className="text-title-12 mt-2 text-red-hover">
          Please enter a valid email address.
        </p>
      )}
      {status === "success" && (
        <p className="text-title-12 mt-2 text-green">
          Thanks for subscribing!
        </p>
      )}
    </div>
  );
}