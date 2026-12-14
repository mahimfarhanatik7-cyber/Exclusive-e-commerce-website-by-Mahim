"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiX } from "react-icons/fi";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { getProduct } from "@/data/products";
import { useShopHydrated } from "@/hooks/useShopHydrated";
import { getTotals, money } from "@/lib/cart";
import { useShop } from "@/store/shop";
import { useToast } from "@/store/toast";

const COLS =
  "md:grid-cols-[2fr_1fr_1fr_.6fr] wide:grid-cols-[347px_323px_353px_67px]";

export default function CartView() {
  const hydrated = useShopHydrated();
  const cart = useShop((s) => s.cart);
  const coupon = useShop((s) => s.coupon);
  const setQuantity = useShop((s) => s.setQuantity);
  const removeFromCart = useShop((s) => s.removeFromCart);
  const applyCoupon = useShop((s) => s.applyCoupon);
  const showToast = useToast((s) => s.show);
  const [code, setCode] = useState("");

  const rows = cart.flatMap((item) => {
    const product = getProduct(item.productId);
    return product ? [{ item, product }] : [];
  });
  const totals = getTotals(cart, coupon);

  const handleApply = () => {
    if (!code.trim()) {
      showToast("Please enter a coupon code");
      return;
    }
    if (applyCoupon(code)) {
      showToast("Coupon applied");
      setCode("");
    } else {
      showToast("Invalid coupon code");
    }
  };

  const outlineBtn =
    "text-title-16 flex h-14 items-center justify-center rounded border border-black/50 px-12 font-medium transition hover:bg-black hover:text-white";

  if (!hydrated) {
    return <div className="container-x min-h-[700px]" />;
  }

  return (
    <div className="container-x pt-10 pb-[140px] lg:pt-[77px]">
      <Breadcrumb
        highlightCurrent
        items={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />

      {rows.length === 0 ? (
        <div className="mt-20 text-center">
          <p className="text-title-24 font-medium">Your cart is empty</p>
          <p className="text-title-14 mt-2 text-black/50">
            Looks like you have not added anything yet.
          </p>
          <Link
            href="/products"
            className="text-title-16 mt-8 inline-flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
          >
            Return To Shop
          </Link>
        </div>
      ) : (
        <>
          {/* টেবিলের হেডার */}
          <div
            className={`mt-10 hidden h-[72px] items-center rounded bg-white px-10 shadow-soft md:grid lg:mt-[81px] ${COLS}`}
          >
            <span className="text-title-16">Product</span>
            <span className="text-title-16">Price</span>
            <span className="text-title-16">Quantity</span>
            <span className="text-title-16">Subtotal</span>
          </div>

          {/* সারি */}
          {rows.map(({ item, product }) => (
            <div
              key={product.id}
              className={`mt-6 grid grid-cols-2 items-center gap-y-3 rounded bg-white p-4 shadow-soft md:mt-10 md:h-[102px] md:gap-y-0 md:px-10 md:py-0 ${COLS}`}
            >
              <div className="col-span-2 flex items-center gap-[21px] md:col-span-1">
                <div className="relative size-[54px] shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="54px"
                    className="object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="absolute -top-1.5 -left-2 flex size-[18px] items-center justify-center rounded-full bg-red text-white transition hover:bg-black"
                  >
                    <FiX size={12} strokeWidth={3} />
                  </button>
                </div>
                <span className="text-title-16">{product.name}</span>
              </div>

              <div className="text-title-16">
                <span className="mr-2 text-black/50 md:hidden">Price:</span>
                {money(product.price)}
              </div>

              <div>
                <div className="flex h-[47px] w-[75px] items-center justify-between rounded border-[1.5px] border-black/40 pr-2 pl-3">
                  <span className="text-title-16">
                    {String(item.quantity).padStart(2, "0")}
                  </span>
                  <span className="flex flex-col">
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity(product.id, item.quantity + 1)}
                      className="flex h-4 items-center transition hover:text-red"
                    >
                      <FiChevronUp size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity(product.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="flex h-4 items-center transition hover:text-red disabled:opacity-30"
                    >
                      <FiChevronDown size={16} />
                    </button>
                  </span>
                </div>
              </div>

              <div className="text-title-16 col-span-2 md:col-span-1">
                <span className="mr-2 text-black/50 md:hidden">Subtotal:</span>
                {money(product.price * item.quantity)}
              </div>
            </div>
          ))}

          {/* বাটন */}
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <Link href="/products" className={outlineBtn}>
              Return To Shop
            </Link>
            <button
              type="button"
              onClick={() => showToast("Cart updated")}
              className={outlineBtn}
            >
              Update Cart
            </button>
          </div>

          {/* কুপন + মোট */}
            <div className="mt-12 flex flex-col gap-10 lg:mt-20 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex w-full flex-wrap gap-4 xl:w-[527px] xl:flex-nowrap">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApply()}
                placeholder="Coupon Code"
                aria-label="Coupon code"
                className="text-title-16 h-14 w-full min-w-0 rounded border border-black px-6 outline-none placeholder:text-black/50 lg:w-[300px] lg:shrink-0"
              />
              <button
                type="button"
                onClick={handleApply}
                className="text-title-16 h-14 shrink-0 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
              >
                Apply Coupon
              </button>
            </div>

              <div className="w-full max-w-[468px] rounded border-[1.5px] border-black px-6 pt-[26px] pb-8 lg:ml-auto xl:ml-0">
              <h2 className="text-title-20 font-medium">Cart Total</h2>

              <div className="text-title-16 mt-[13px]">
                <div className="flex h-14 items-center justify-between border-b border-black/50">
                  <span>Subtotal:</span>
                  <span>{money(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex h-14 items-center justify-between border-b border-black/50">
                    <span>Discount ({coupon}):</span>
                    <span>-{money(totals.discount)}</span>
                  </div>
                )}
                <div className="flex h-14 items-center justify-between border-b border-black/50">
                  <span>Shipping:</span>
                  <span>
                    {totals.shipping === 0 ? "Free" : money(totals.shipping)}
                  </span>
                </div>
                <div className="flex h-14 items-center justify-between">
                  <span>Total:</span>
                  <span>{money(totals.total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="text-title-16 mx-auto mt-0.5 flex h-14 w-fit items-center justify-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
              >
                Proceed to checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}