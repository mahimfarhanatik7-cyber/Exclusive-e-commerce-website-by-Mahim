"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import ProductCard from "@/components/shop/ProductCard";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { sidebarCategories } from "@/data/categories";
import { colorTags, products } from "@/data/products";

const COLORS = [
  { slug: "black", label: "Black", dot: "#000000" },
  { slug: "red", label: "Red", dot: "#ff0000" },
  { slug: "green", label: "Green", dot: "#01ff38" },
];
const PAGE_SIZES = [6, 9, 12, 18];
const DEFAULT_SIZE = 9;

function Filters({
  category,
  color,
  onCategory,
  onColor,
}: {
  category: string;
  color: string;
  onCategory: (slug: string) => void;
  onColor: (slug: string) => void;
}) {
  return (
    <div>
      <h2 className="text-title-20 font-semibold">Shop by Category</h2>
      <ul className="mt-4 flex flex-col gap-4">
        {sidebarCategories.map((cat) => (
          <li key={cat.slug}>
            <button
              type="button"
              onClick={() => onCategory(cat.slug)}
              aria-pressed={category === cat.slug}
              className={`text-title-16 text-left transition hover:text-red ${
                category === cat.slug ? "font-medium text-red" : ""
              }`}
            >
              {cat.label}
            </button>
          </li>
        ))}
      </ul>

      <h2 className="text-title-20 mt-10 font-semibold">Shop by Color</h2>
      <ul className="mt-5 flex flex-col gap-6">
        {COLORS.map((c) => (
          <li key={c.slug}>
            <button
              type="button"
              onClick={() => onColor(c.slug)}
              aria-pressed={color === c.slug}
              className={`text-title-16 flex items-center gap-2.5 transition hover:text-black ${
                color === c.slug ? "font-medium text-black" : "text-black/60"
              }`}
            >
              <span
                className="size-3 rounded-full"
                style={{ backgroundColor: c.dot }}
              />
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProductsView() {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";
  const color = params.get("color") ?? "";
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const showParam = Number(params.get("show"));
  const pageSize = PAGE_SIZES.includes(showParam) ? showParam : DEFAULT_SIZE;
  const pageParam = Math.max(1, Number(params.get("page")) || 1);

  const update = (
    changes: Record<string, string | null>,
    scroll = false,
  ) => {
    const next = new URLSearchParams(params.toString());
    if (!("page" in changes)) next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.push(qs ? `/products?${qs}` : "/products", { scroll });
  };

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (!category || p.categories.includes(category)) &&
          (!color || colorTags[p.id]?.includes(color)) &&
          (!q || p.name.toLowerCase().includes(q)),
      ),
    [category, color, q],
  );

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(pageParam, pages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const hasFilters = Boolean(category || color || q);

  const toggleCategory = (slug: string) =>
    update({ category: category === slug ? null : slug });
  const toggleColor = (slug: string) =>
    update({ color: color === slug ? null : slug });

  return (
    <div className="container-x pt-10 pb-[100px] lg:pt-[77px]">
      <Breadcrumb items={[{ label: "home", href: "/" }, { label: "shop" }]} />

      <div className="mt-8 lg:mt-[51px] lg:flex">
        {/* ডেস্কটপ সাইডবার */}
        <aside className="hidden w-[280px] shrink-0 lg:-ml-[5px] lg:block">
          <Filters
            category={category}
            color={color}
            onCategory={toggleCategory}
            onColor={toggleColor}
          />
        </aside>

        <div className="min-w-0 flex-1 lg:pr-[25px]">
          {/* মোবাইল/ট্যাবলেটের ফিল্টার */}
          <details className="mb-6 rounded border border-black/30 lg:hidden">
            <summary className="text-title-16 cursor-pointer px-4 py-3 font-medium">
              Filters{hasFilters ? " (active)" : ""}
            </summary>
            <div className="px-4 pb-5">
              <Filters
                category={category}
                color={color}
                onCategory={toggleCategory}
                onColor={toggleColor}
              />
            </div>
          </details>

          {/* Show */}
          <div className="flex items-center justify-between gap-4 lg:justify-end lg:pr-[13px]">
            <p className="text-title-14 text-black/50 lg:hidden">
              {filtered.length} products
            </p>
            <label className="text-title-16 flex items-center gap-[13px]">
              Show :
              <select
                value={pageSize}
                onChange={(e) =>
                  update({
                    show:
                      e.target.value === String(DEFAULT_SIZE)
                        ? null
                        : e.target.value,
                  })
                }
                className="text-title-16 h-[30px] w-24 appearance-none rounded border border-black/30 bg-white [text-align-last:center] outline-none focus:border-black"
              >
                {PAGE_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* গ্রিড */}
          {visible.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] md:gap-y-9 lg:grid-cols-3">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-16 text-center">
              <p className="text-title-20 font-medium">No products found</p>
              <p className="text-title-14 mt-2 text-black/50">
                Try a different category, color or search word.
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() =>
                    update({ category: null, color: null, q: null })
                  }
                  className="text-title-16 mt-6 rounded bg-red px-8 py-3 font-medium text-text-light transition hover:bg-red-hover"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {/* পেজিনেশন */}
          {pages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-14 flex flex-wrap justify-center gap-2"
            >
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() =>
                    update({ page: n === 1 ? null : String(n) }, true)
                  }
                  aria-current={n === current ? "page" : undefined}
                  className={`text-title-16 size-10 rounded border transition ${
                    n === current
                      ? "border-red bg-red text-text-light"
                      : "border-black/30 hover:border-red hover:text-red"
                  }`}
                >
                  {n}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}