"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FiLogOut,
  FiShoppingBag,
  FiStar,
  FiUser,
  FiXCircle,
} from "react-icons/fi";
import { useAuth } from "@/store/auth";
import { useToast } from "@/store/toast";

const items = [
  { label: "Manage My Account", href: "/account", Icon: FiUser },
  { label: "My Order", href: "/account?section=orders", Icon: FiShoppingBag },
  {
    label: "My Cancellations",
    href: "/account?section=cancellations",
    Icon: FiXCircle,
  },
  { label: "My Reviews", href: "/account?section=reviews", Icon: FiStar },
];

export default function UserMenu() {
  const router = useRouter();
  const logOut = useAuth((s) => s.logOut);
  const showToast = useToast((s) => s.show);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleLogout = () => {
    logOut();
    setOpen(false);
    showToast("Logged out");
    router.push("/");
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-expanded={open}
        className="flex size-8 items-center justify-center rounded-full bg-red text-text-light transition hover:bg-red-hover"
      >
        <FiUser size={20} />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+4px)] right-0 z-50 w-[225px] rounded bg-black/70 pt-[14px] pb-1 text-text-light backdrop-blur-[10px]">
          <ul>
            {items.map(({ label, href, Icon }, i) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`text-title-14 flex items-center gap-4 px-5 transition hover:opacity-70 ${
                    i === 0 ? "h-[42px]" : "h-[37px]"
                  }`}
                >
                  <span
                    className={`flex shrink-0 items-center justify-center ${
                      i === 0 ? "w-8" : "w-6"
                    }`}
                  >
                    <Icon size={i === 0 ? 28 : 24} strokeWidth={1.5} />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className="text-title-14 flex h-[37px] w-full items-center gap-4 px-5 text-left transition hover:opacity-70"
              >
                <span className="flex w-6 shrink-0 items-center justify-center">
                  <FiLogOut size={24} strokeWidth={1.5} />
                </span>
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}