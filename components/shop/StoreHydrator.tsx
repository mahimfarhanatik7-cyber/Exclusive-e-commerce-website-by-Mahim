"use client";

import { useEffect } from "react";
import { useAuth } from "@/store/auth";
import { useShop } from "@/store/shop";

export default function StoreHydrator() {
  useEffect(() => {
    // সেভ করা কার্ট, উইশলিস্ট, অর্ডার ও অ্যাকাউন্ট লোড
    useShop.persist.rehydrate();
    useAuth.persist.rehydrate();

    // অন্য ট্যাবে কিছু বদলালে এই ট্যাবেও সাথে সাথে আপডেট
    const onStorage = (e: StorageEvent) => {
      if (e.key === "exclusive-shop") useShop.persist.rehydrate();
      if (e.key === "exclusive-auth") useAuth.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}