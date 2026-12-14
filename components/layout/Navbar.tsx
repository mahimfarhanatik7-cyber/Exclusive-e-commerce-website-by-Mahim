"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiHeart,
  FiMenu,
  FiSearch,
  FiShoppingCart,
  FiX,
} from "react-icons/fi";
import { useAuth } from "@/store/auth";
import { useShop } from "@/store/shop";
import UserMenu from "./UserMenu";

const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
  { href: "/signup", label: "Sign Up" },
];

function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="text-title-12 absolute -top-[5px] -right-[5px] flex size-4 items-center justify-center rounded-full bg-red leading-none text-text-light">
      {count > 9 ? "9+" : count}
    </span>
  );
}

function SearchForm({
  className = "",
  onSearch,
}: {
  className?: string;
  onSearch?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/products?q=${encodeURIComponent(q)}`);
    onSearch?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`h-[38px] items-center rounded bg-secondary pr-3.5 pl-5 ${className}`}
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="What are you looking for?"
        aria-label="Search products"
        className="text-title-12 min-w-0 flex-1 bg-transparent outline-none placeholder:text-black/50"
      />
      <button type="submit" aria-label="Search" className="shrink-0">
        <FiSearch size={24} />
      </button>
    </form>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const user = useAuth((s) => s.user);
  const wishlistCount = useShop((s) => s.wishlist.length);
  const cartCount = useShop((s) => s.cart.length);

  const onAuthPage = pathname === "/signup" || pathname === "/login";
  const visibleLinks = links.filter(
    (link) => !(user && link.href === "/signup"),
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="border-b border-black/30 bg-white">
      <div className="container-x flex h-[72px] items-center lg:h-[93px] lg:items-start lg:pt-10">
        <div className="flex h-[38px] w-full items-center">
          {/* লোগো */}
          <Link
            href="/"
            className="font-heading text-heading-24 shrink-0 font-bold tracking-[0.03em] lg:mr-8 xl:mr-0 xl:w-[308px]"
          >
            Exclusive
          </Link>

          {/* ডেস্কটপ মেনু */}
          <nav className="hidden items-center gap-8 lg:flex xl:gap-12">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-title-16 border-b transition hover:border-black/50 ${
                  isActive(link.href) ? "border-black/50" : "border-transparent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ডানদিক: সার্চ + আইকন */}
          <div className="ml-auto flex items-center">
            <SearchForm className="hidden lg:flex lg:w-[200px] xl:w-[243px]" />

            <div
              className={`ml-6 flex items-center gap-4 ${
                onAuthPage && !user ? "lg:hidden" : ""
              }`}
            >
              {!onAuthPage && (
                <>
                  <Link
                    href="/wishlist"
                    aria-label="Wishlist"
                    className="relative flex size-8 items-center justify-center"
                  >
                    <FiHeart size={24} />
                    <Badge count={wishlistCount} />
                  </Link>
                  <Link
                    href="/cart"
                    aria-label="Cart"
                    className="relative flex size-8 items-center justify-center"
                  >
                    <FiShoppingCart size={24} />
                    <Badge count={cartCount} />
                  </Link>
                </>
              )}

              {user && <UserMenu />}

              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="flex size-8 items-center justify-center lg:hidden"
              >
                {open ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* মোবাইল/ট্যাবলেট মেনু */}
      {open && (
        <div className="border-t border-black/10 lg:hidden">
          <div className="container-x flex flex-col gap-4 py-4">
            <SearchForm
              className="flex w-full"
              onSearch={() => setOpen(false)}
            />
            <nav className="flex flex-col">
              {visibleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-title-16 py-3 ${
                    isActive(link.href) ? "font-medium text-red" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}