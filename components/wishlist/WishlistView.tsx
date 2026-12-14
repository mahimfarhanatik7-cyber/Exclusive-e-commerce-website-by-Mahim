"use client";

import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { exploreProducts, getProduct } from "@/data/products";
import { useShopHydrated } from "@/hooks/useShopHydrated";
import { useShop } from "@/store/shop";
import { useToast } from "@/store/toast";

const outlineBtn =
  "text-title-16 flex h-14 items-center justify-center rounded border border-black/50 px-12 font-medium transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-black";

export default function WishlistView() {
  const hydrated = useShopHydrated();
  const wishlist = useShop((s) => s.wishlist);
  const moveAllToCart = useShop((s) => s.moveAllToCart);
  const showToast = useToast((s) => s.show);

  const items = wishlist.flatMap((id) => {
    const product = getProduct(id);
    return product ? [product] : [];
  });
  const suggestions = exploreProducts
    .filter((p) => !wishlist.includes(p.id))
    .slice(0, 4);

  if (!hydrated) {
    return <div className="container-x min-h-[700px]" />;
  }

  return (
    <div className="container-x pt-10 pb-[100px] lg:pt-20 lg:pb-[140px]">
      {/* Wishlist */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-title-20">Wishlist ({items.length})</h1>
        <button
          type="button"
          disabled={items.length === 0}
          onClick={() => {
            moveAllToCart();
            showToast("All items moved to your cart");
          }}
          className={outlineBtn}
        >
          Move All To Bag
        </button>
      </div>

      {items.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] lg:mt-[60px] lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} mode="wishlist" />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-title-20 font-medium">Your wishlist is empty</p>
          <p className="text-title-14 mt-2 text-black/50">
            Tap the heart on any product to save it here.
          </p>
          <Link
            href="/products"
            className="text-title-16 mt-8 inline-flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
          >
            Return To Shop
          </Link>
        </div>
      )}

      {/* Just For You */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 lg:mt-20">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-red" />
          <h2 className="text-title-20">Just For You</h2>
        </div>
        <Link href="/products" className={outlineBtn}>
          See All
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] lg:mt-[60px] lg:grid-cols-4">
        {suggestions.map((product) => (
          <ProductCard key={product.id} product={product} mode="suggestion" />
        ))}
      </div>
    </div>
  );
}