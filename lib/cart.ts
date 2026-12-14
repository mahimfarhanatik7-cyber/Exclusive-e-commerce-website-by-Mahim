import { getProduct } from "@/data/products";

export type CartItem = { productId: string; quantity: number };

export const FREE_SHIPPING_OVER = 140;
export const SHIPPING_FEE = 15;

/** কুপন কোড → ছাড়ের শতাংশ */
export const COUPONS: Record<string, number> = {
  EXCLUSIVE10: 10,
  WELCOME5: 5,
};

export function getTotals(cart: CartItem[], coupon: string | null) {
  const subtotal = cart.reduce(
    (sum, item) => sum + (getProduct(item.productId)?.price ?? 0) * item.quantity,
    0,
  );
  const percent = coupon ? (COUPONS[coupon] ?? 0) : 0;
  const discount = Math.round(subtotal * percent) / 100;
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    discount,
    shipping,
    total: Math.round((subtotal - discount + shipping) * 100) / 100,
  };
}

/** $1750 (পূর্ণ সংখ্যা) অথবা $12.50 */
export function money(value: number) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}