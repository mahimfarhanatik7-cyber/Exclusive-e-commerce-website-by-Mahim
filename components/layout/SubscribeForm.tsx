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
    <div>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex h-12 w-[217px] items-center rounded border-[1.5px] border-text-light pr-3 pl-4"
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
          className="text-title-16 min-w-0 flex-1 bg-transparent text-text-light outline-none placeholder:text-text-light/40"
        />
        <button type="submit" aria-label="Subscribe" className="text-text-light">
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