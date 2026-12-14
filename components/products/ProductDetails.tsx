"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FiHeart, FiMinus, FiPlus } from "react-icons/fi";
import { LuRefreshCw, LuTruck } from "react-icons/lu";
import ProductCard from "@/components/shop/ProductCard";
import Stars from "@/components/shop/Stars";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  descriptions,
  gallery as galleries,
  products,
  sizeOptions,
  type Product,
} from "@/data/products";
import { useShop } from "@/store/shop";
import { useToast } from "@/store/toast";

const CATEGORY_LABELS: Record<string, string> = {
  "womens-fashion": "Woman’s Fashion",
  "mens-fashion": "Men’s Fashion",
  electronics: "Electronics",
  "home-lifestyle": "Home & Lifestyle",
  medicine: "Medicine",
  "sports-outdoor": "Sports & Outdoor",
  "babys-toys": "Baby’s & Toys",
  "groceries-pets": "Groceries & Pets",
  "health-beauty": "Health & Beauty",
  phones: "Phones",
  computers: "Computers",
  smartwatch: "SmartWatch",
  camera: "Camera",
  headphones: "HeadPhones",
  gaming: "Gaming",
};

export default function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  const addToCart = useShop((s) => s.addToCart);
  const toggleWishlist = useShop((s) => s.toggleWishlist);
  const inWishlist = useShop((s) => s.wishlist.includes(product.id));
  const showToast = useToast((s) => s.show);

  const images = galleries[product.id] ?? [product.image];
  const sizes = sizeOptions[product.id];
  const description =
    descriptions[product.id] ??
    `${product.name}. Premium quality from Exclusive with fast delivery and 30 days easy returns.`;

  const [active, setActive] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(sizes ? (sizes[2] ?? sizes[0]) : "");
  const [quantity, setQuantity] = useState(1);

  const categorySlug = product.categories[product.categories.length - 1];
  const categoryLabel = CATEGORY_LABELS[categorySlug] ?? "Shop";

  const thumbs = images
    .map((src, i) => ({ src, i }))
    .filter(({ i }) => i !== active);

  const related = [
    ...products.filter(
      (p) =>
        p.id !== product.id &&
        p.categories.some((c) => product.categories.includes(c)),
    ),
    ...products.filter((p) => p.id !== product.id && p.flashSale),
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product.id, quantity);
    showToast(`${product.name} added to cart`);
    router.push("/checkout");
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    showToast(inWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="container-x pt-10 pb-[140px] lg:pt-[77px]">
      <Breadcrumb
        highlightCurrent
        items={[
          { label: "Account", href: "/account" },
          {
            label: categoryLabel,
            href: `/products?category=${categorySlug}`,
          },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:mt-[82px] lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-[50px] wide:grid-cols-[700px_400px] wide:gap-[70px]">
        {/* গ্যালারি */}
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-[30px]">
          <div className="relative order-1 aspect-[500/600] w-full overflow-hidden rounded bg-secondary lg:order-2 lg:aspect-auto lg:h-[600px] lg:flex-1">
            <Image
              src={images[active]}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-contain p-4"
            />
          </div>

          {thumbs.length > 0 && (
            <div className="order-2 flex gap-4 overflow-x-auto lg:order-1 lg:w-[170px] lg:shrink-0 lg:flex-col lg:overflow-visible">
              {thumbs.map(({ src, i }) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  className="relative h-20 w-24 shrink-0 overflow-hidden rounded bg-secondary transition hover:ring-2 hover:ring-red sm:h-[138px] sm:w-[170px]"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="170px"
                    className="object-contain p-3"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* তথ্য */}
        <div className="flex flex-col lg:min-h-[600px]">
          <h1 className="font-heading text-[24px] leading-6 font-semibold tracking-[0.04em]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Stars rating={product.rating} />
            <span className="text-title-14 text-black/50">
              ({product.reviews} Reviews)
            </span>
            <span aria-hidden className="mx-1.5 h-4 w-px bg-black/50" />
            <span className="text-title-14 text-green/60">In Stock</span>
          </div>

          <p className="font-heading mt-4 text-[24px] leading-6 tracking-[0.03em]">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-title-14 mt-6 max-w-[400px]">{description}</p>

          <hr className="mt-6 border-black/50" />

          {product.colors && (
            <div className="mt-5 flex items-center gap-6">
              <span className="font-heading text-[20px] leading-6 tracking-[0.03em]">
                Colours:
              </span>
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
            </div>
          )}

          {sizes && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="font-heading text-[20px] leading-6 tracking-[0.03em]">
                Size:
              </span>
              <div className="flex gap-4">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`text-title-14 size-8 rounded-[3px] border font-medium transition ${
                      size === s
                        ? "border-red bg-red text-text-light"
                        : "border-black/50 hover:border-red"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* পরিমাণ + Buy Now + হার্ট */}
          <div className="mt-6 flex h-11 items-stretch gap-4">
            <div className="flex">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex w-10 items-center justify-center rounded-l border border-black/50 transition hover:bg-black hover:text-white"
              >
                <FiMinus size={24} />
              </button>
              <span className="text-title-20 flex w-[78px] items-center justify-center border-y border-black/50 font-medium">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex w-10 items-center justify-center rounded-r bg-red text-text-light transition hover:bg-red-hover"
              >
                <FiPlus size={24} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="text-title-16 flex-1 rounded bg-red font-medium text-text-light transition hover:bg-red-hover"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={inWishlist}
              className="flex size-11 shrink-0 items-center justify-center rounded border border-black/50 transition hover:border-red"
            >
              {inWishlist ? (
                <FaHeart size={22} className="text-red" />
              ) : (
                <FiHeart size={24} />
              )}
            </button>
          </div>

          {/* ডেলিভারি বক্স */}
          <div className="mt-10 rounded border border-black/50">
            <div className="flex h-[90px] items-center gap-4 border-b border-black/50 px-4">
              <LuTruck size={40} strokeWidth={1.5} className="shrink-0" />
              <div>
                <p className="text-title-16 font-medium">Free Delivery</p>
                <button
                  type="button"
                  onClick={() =>
                    showToast("Delivery is available in your area")
                  }
                  className="text-title-12 text-left font-medium underline"
                >
                  Enter your postal code for Delivery Availability
                </button>
              </div>
            </div>
            <div className="flex h-[90px] items-center gap-4 px-4">
              <LuRefreshCw size={40} strokeWidth={1.5} className="shrink-0" />
              <div>
                <p className="text-title-16 font-medium">Return Delivery</p>
                <p className="text-title-12 font-medium">
                  Free 30 Days Delivery Returns.{" "}
                  <button
                    type="button"
                    onClick={() =>
                      showToast("Free returns within 30 days of delivery")
                    }
                    className="underline"
                  >
                    Details
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Item */}
      {related.length > 0 && (
        <section className="mt-[100px] lg:mt-[140px]">
          <SectionLabel>Related Item</SectionLabel>
          <div className="mt-[60px] grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}