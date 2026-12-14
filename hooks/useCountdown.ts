"use client";

import { useEffect, useRef, useState } from "react";

/**
 * কাউন্টডাউন। শেষ সময় localStorage এ রাখা হয়, তাই রিফ্রেশ করলে রিসেট হয় না।
 * শেষ হয়ে গেলে নতুন করে শুরু হয়।
 */
export function useCountdown(storageKey: string, defaultSeconds: number) {
  const [total, setTotal] = useState(defaultSeconds);
  const endRef = useRef<number | null>(null);

  useEffect(() => {
    const getEnd = () => {
      const fallback = Date.now() + defaultSeconds * 1000;
      try {
        const saved = Number(localStorage.getItem(storageKey));
        if (saved > Date.now()) return saved;
        localStorage.setItem(storageKey, String(fallback));
      } catch {
        // localStorage বন্ধ থাকলে মেমোরির মান দিয়েই চলবে
      }
      return fallback;
    };

    const tick = () => {
      if (endRef.current === null || endRef.current <= Date.now()) {
        endRef.current = getEnd();
      }
      setTotal(Math.max(0, Math.floor((endRef.current - Date.now()) / 1000)));
    };

    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [storageKey, defaultSeconds]);

  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}