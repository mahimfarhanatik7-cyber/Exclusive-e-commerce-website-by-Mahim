"use client";

import { useSyncExternalStore } from "react";
import { useAuth } from "@/store/auth";

const subscribe = (onChange: () => void) =>
  useAuth.persist?.onFinishHydration(onChange) ?? (() => {});

const getSnapshot = () => useAuth.persist?.hasHydrated() ?? false;
const getServerSnapshot = () => false;

export function useAuthHydrated() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}