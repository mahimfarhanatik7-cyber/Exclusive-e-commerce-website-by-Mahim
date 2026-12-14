"use client";

import { useSyncExternalStore } from "react";
import { useShop } from "@/store/shop";

const subscribe = (onChange: () => void) =>
  useShop.persist?.onFinishHydration(onChange) ?? (() => {});

const getSnapshot = () => useShop.persist?.hasHydrated() ?? false;

// সার্ভারে ও হাইড্রেশনের প্রথম রেন্ডারে সবসময় false
const getServerSnapshot = () => false;

export function useShopHydrated() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}