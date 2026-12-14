"use client";

import { useToast } from "@/store/toast";

export default function Toaster() {
  const toasts = useToast((s) => s.toasts);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="text-title-14 rounded bg-black px-5 py-3 text-text-light shadow-strong"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}