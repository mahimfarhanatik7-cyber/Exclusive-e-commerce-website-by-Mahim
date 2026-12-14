"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FiEye, FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import type { Product } from "@/data/products";
import { useShop } from "@/store/shop";
import { useToast } from "@/store/toast";
import Stars from "./Stars";

type Props = {
  product: Product;
  hideBadge?: boolean;
  /** stacked: দাম আর তারা আলাদা সারিতে; inline: এক সারিতে (Explore) */
  variant?: "stacked" | "inline";
  /** default: হার্ট+চোখ; wishlist: ডাস্টবিন; suggestion: শুধু চোখ */
  mode?: "default" | "wishlist" | "suggestion";
};

// Figma-তে কার্ডের প্রস্থ
const CARD_WIDTH = 270;

const circleBtn =
  "flex size-[34px] items-center justify-center rounded-full bg-white transition hover:bg-red-hover hover:text-white";

export default function ProductCard({
  product,
  hideBadge = false,
  variant = "stacked",
  mode = "default",
}: Props) {
  const inWishlist = useShop((s) => s.wishlist.includes(product.id));
  const toggleWishlist = useShop((s) => s.toggleWishlist);
  const removeFromWishlist = useShop((s) => s.removeFromWishlist);
  const addToCart = useShop((s) => s.addToCart);
  const showToast = useToast((s) => s.show);
  const [colorIndex, setColorIndex] = useState(0);

  const href = `/products/${product.id}`;
  const [imgW, imgH] = product.imageSize;
  const offsetY = product.imageOffsetY ?? 0;
  const alwaysBar = mode !== "default";

  const badge = hideBadge
    ? null
    : product.isNew
      ? { label: "NEW", className: "bg-green" }
      : product.discount
        ? { label: `-${product.discount}%`, className: "bg-red" }
        : null;

  const handleWishlist = () => {
    toggleWishlist(product.id);
    showToast(inWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleRemove = () => {
    removeFromWishlist(product.id);
    showToast("Removed from wishlist");
  };

  const handleAddToCart = () => {
    addToCart(product.id);
    showToast(`${product.name} added to cart`);
  };

  const price = (
    <div className="text-title-16 flex gap-3 font-medium">
      <span className="text-red">${product.price}</span>
      {product.oldPrice && (
        <span className="text-black/50 line-through">${product.oldPrice}</span>
      )}
    </div>
  );

  const rating = (
    <div className="flex items-center gap-2.5">
      <Stars rating={product.rating} />
      <span className="text-title-14 font-semibold text-black/50">
        ({product.reviews})
      </span>
    </div>
  );

  return (
    <article className="group">
      <div className="relative aspect-[270/250] overflow-hidden rounded bg-secondary">
        {/* ছবি: Figma-র মাপ ও জায়গা অনুযায়ী */}
        <Link
          href={href}
          aria-label={product.name}
          className="absolute inset-0 block overflow-hidden"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={imgW}
            height={imgH}
            sizes="(min-width: 1280px) 400px, 60vw"
            className="absolute top-1/2 left-1/2 max-w-none"
            style={{
              width: `${(imgW / CARD_WIDTH) * 100}%`,
              height: "auto",
              transform: `translate(-50%, calc(-50% + ${(offsetY / imgH) * 100}%))`,
            }}
          />
        </Link>

        {badge && (
          <span
            className={`text-title-12 absolute top-3 left-3 rounded px-3 py-1 text-text-light ${badge.className}`}
          >
            {badge.label}
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {mode === "default" && (
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                inWishlist ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={inWishlist}
              className={circleBtn}
            >
              {inWishlist ? (
                <FaHeart size={18} className="text-red" />
              ) : (
                <FiHeart size={20} />
              )}
            </button>
          )}

          {mode === "wishlist" && (
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove from wishlist"
              className={circleBtn}
            >
              <FiTrash2 size={20} />
            </button>
          )}

          {mode !== "wishlist" && (
            <Link
              href={href}
              aria-label={`View ${product.name}`}
              className={circleBtn}
            >
              <FiEye size={20} />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`absolute inset-x-0 bottom-0 flex h-[41px] items-center justify-center gap-2 bg-black text-text-light transition ${
            alwaysBar
              ? "text-title-14"
              : "text-title-16 font-medium fine:opacity-0 fine:group-focus-within:opacity-100 fine:group-hover:opacity-100"
          }`}
        >
          {alwaysBar && <FiShoppingCart size={24} />}
          Add To Cart
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={href}
          className="text-title-16 font-medium transition hover:text-red"
        >
          {product.name}
        </Link>

        {mode === "wishlist" ? (
          price
        ) : variant === "inline" ? (
          <div className="flex flex-wrap items-center gap-x-3">
            {price}
            {rating}
          </div>
        ) : (
          <>
            {price}
            {rating}
          </>
        )}

        {product.colors && (
          <div className="flex items-center gap-2">
            {product.colors.map((color, i) => {
              const selected = i === colorIndex;
              return (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select color ${color}`}
                  aria-pressed={selected}
                  onClick={() => setColorIndex(i)}
                  className={`flex size-5 items-center justify-center rounded-full ${
                    selected ? "border-2 border-black" : ""
                  }`}
                  style={selected ? undefined : { backgroundColor: color }}
                >
                  {selected && (
                    <span
                      className="size-3 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}