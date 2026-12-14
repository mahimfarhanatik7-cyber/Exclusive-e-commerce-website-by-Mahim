import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct } from "@/data/products";
import { COUPONS, getTotals, type CartItem } from "@/lib/cart";

export type { CartItem };

export type Payment = "bank" | "cod";

export type BillingDetails = {
  firstName: string;
  companyName: string;
  streetAddress: string;
  apartment: string;
  city: string;
  phone: string;
  email: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  payment: Payment;
  status: "Processing" | "Cancelled";
  billing: BillingDetails;
};

type ShopState = {
  cart: CartItem[];
  wishlist: string[];
  coupon: string | null;
  orders: Order[];
  savedBilling: BillingDetails | null;

  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  moveAllToCart: () => void;

  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  setSavedBilling: (billing: BillingDetails | null) => void;
  placeOrder: (input: {
    billing: BillingDetails;
    payment: Payment;
  }) => string;
  cancelOrder: (orderId: string) => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      coupon: null,
      orders: [],
      savedBilling: null,

      addToCart: (productId, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((i) => i.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.productId === productId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            };
          }
          return { cart: [...state.cart, { productId, quantity }] };
        }),

      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.productId !== productId),
        })),

      setQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.max(1, quantity) }
              : i,
          ),
        })),

      clearCart: () => set({ cart: [], coupon: null }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      removeFromWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((id) => id !== productId),
        })),

      moveAllToCart: () =>
        set((state) => {
          const cart = [...state.cart];
          for (const id of state.wishlist) {
            if (!cart.some((i) => i.productId === id)) {
              cart.push({ productId: id, quantity: 1 });
            }
          }
          return { cart, wishlist: [] };
        }),

      applyCoupon: (code) => {
        const key = code.trim().toUpperCase();
        if (!COUPONS[key]) return false;
        set({ coupon: key });
        return true;
      },

      removeCoupon: () => set({ coupon: null }),

      setSavedBilling: (billing) => set({ savedBilling: billing }),

      placeOrder: ({ billing, payment }) => {
        const state = get();
        const totals = getTotals(state.cart, state.coupon);
        const items: OrderItem[] = state.cart.flatMap((item) => {
          const product = getProduct(item.productId);
          return product
            ? [
                {
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  quantity: item.quantity,
                  image: product.image,
                },
              ]
            : [];
        });
        const order: Order = {
          id: `EX${Date.now().toString().slice(-8)}`,
          date: new Date().toISOString(),
          items,
          ...totals,
          payment,
          status: "Processing",
          billing,
        };
        set({ orders: [order, ...state.orders], cart: [], coupon: null });
        return order.id;
      },

      cancelOrder: (orderId) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status: "Cancelled" } : o,
          ),
        })),
    }),
    {
      name: "exclusive-shop",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);