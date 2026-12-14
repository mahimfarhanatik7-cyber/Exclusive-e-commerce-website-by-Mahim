"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiCheck } from "react-icons/fi";

export default function OrderSuccess() {
  const id = useSearchParams().get("id");

  return (
    <div className="container-x flex flex-col items-center py-[100px] text-center lg:py-[140px]">
      <span className="flex size-20 items-center justify-center rounded-full bg-green text-black">
        <FiCheck size={40} strokeWidth={2.5} />
      </span>

      <h1 className="font-heading mt-8 text-[28px] leading-8 font-medium tracking-[0.04em] sm:text-[36px]">
        Thank you for your order!
      </h1>

      <p className="text-title-16 mt-4">
        {id ? (
          <>
            Your order <span className="font-medium">{id}</span> has been
            placed successfully.
          </>
        ) : (
          "Your order has been placed successfully."
        )}
      </p>
      <p className="text-title-14 mt-2 text-black/50">
        We will contact you soon to confirm the delivery.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/products"
          className="text-title-16 flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
        >
          Continue Shopping
        </Link>
        <Link
          href="/account?section=orders"
          className="text-title-16 flex h-14 items-center rounded border border-black/50 px-12 font-medium transition hover:bg-black hover:text-white"
        >
          View My Orders
        </Link>
      </div>
    </div>
  );
}