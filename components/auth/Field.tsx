"use client";

import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

type Props = React.ComponentProps<"input"> & { error?: string };

export default function Field({
  error,
  type = "text",
  className = "",
  ...props
}: Props) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <div className="relative">
        <input
          {...props}
          type={isPassword && visible ? "text" : type}
          aria-invalid={error ? true : undefined}
          className={`text-title-16 w-full border-b bg-transparent pb-2 outline-none placeholder:text-black/40 ${
            isPassword ? "pr-8" : ""
          } ${error ? "border-red" : "border-black/50 focus:border-black"} ${className}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-0 bottom-2 text-black/50 transition hover:text-black"
          >
            {visible ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-title-12 mt-1 text-red">
          {error}
        </p>
      )}
    </div>
  );
}