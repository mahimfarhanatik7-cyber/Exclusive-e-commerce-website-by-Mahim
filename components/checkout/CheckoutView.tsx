"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiCheck } from "react-icons/fi";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { getProduct } from "@/data/products";
import { useShopHydrated } from "@/hooks/useShopHydrated";
import { getTotals, money } from "@/lib/cart";
import { billingSchema, type BillingValues } from "@/lib/validation";
import { useShop, type Payment } from "@/store/shop";
import { useToast } from "@/store/toast";

const emptyValues: BillingValues = {
  firstName: "",
  companyName: "",
  streetAddress: "",
  apartment: "",
  city: "",
  phone: "",
  email: "",
};

function BillingField({
  label,
  required,
  error,
  ...props
}: React.ComponentProps<"input"> & {
  label: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-title-16 block text-black/40">
        {label}
        {required && <span className="text-red/50">*</span>}
      </span>
      <input
        {...props}
        aria-invalid={error ? true : undefined}
        className="text-title-16 mt-2 h-[50px] w-full rounded bg-secondary px-4 outline-none focus:ring-1 focus:ring-black/30 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red"
      />
      {error && (
        <span role="alert" className="text-title-12 mt-1 block text-red">
          {error}
        </span>
      )}
    </label>
  );
}

function Radio({
  checked,
  onChange,
  label,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-4">
      <input
        type="radio"
        name="payment"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-black after:size-3 after:rounded-full after:bg-black after:opacity-0 peer-checked:after:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-black/40" />
      <span className="text-title-16">{label}</span>
      {children}
    </label>
  );
}

export default function CheckoutView() {
  const router = useRouter();
  const hydrated = useShopHydrated();
  const cart = useShop((s) => s.cart);
  const coupon = useShop((s) => s.coupon);
  const savedBilling = useShop((s) => s.savedBilling);
  const applyCoupon = useShop((s) => s.applyCoupon);
  const setSavedBilling = useShop((s) => s.setSavedBilling);
  const placeOrder = useShop((s) => s.placeOrder);
  const showToast = useToast((s) => s.show);

  const [payment, setPayment] = useState<Payment>("cod");
  const [saveInfo, setSaveInfo] = useState(true);
  const [code, setCode] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BillingValues>({
    resolver: zodResolver(billingSchema),
    defaultValues: emptyValues,
  });

  // আগে সেভ করা তথ্য থাকলে ফর্মে বসানো
  useEffect(() => {
    if (savedBilling) reset(savedBilling);
  }, [savedBilling, reset]);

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

  // ফর্ম ঠিক থাকলে অর্ডার হবে
  const onSubmit = (values: BillingValues) => {
    if (rows.length === 0) {
      showToast("Your cart is empty");
      return;
    }
    const billing = {
      firstName: values.firstName,
      companyName: values.companyName ?? "",
      streetAddress: values.streetAddress,
      apartment: values.apartment ?? "",
      city: values.city,
      phone: values.phone,
      email: values.email,
    };
    setSavedBilling(saveInfo ? billing : null);
    const orderId = placeOrder({ billing, payment });
    showToast(`Order ${orderId} placed successfully`);
    router.push(`/order-success?id=${orderId}`);
  };

  // ফর্মে ভুল থাকলে মেসেজ
  const onInvalid = () => {
    showToast("Please fill in the highlighted fields");
  };

  if (!hydrated) {
    return <div className="container-x min-h-[900px]" />;
  }

  return (
    <div className="container-x pt-10 pb-[140px] lg:pt-[77px]">
      <Breadcrumb
        highlightCurrent
        items={[
          { label: "Account", href: "/account" },
          { label: "My Account", href: "/account" },
          { label: "Product", href: "/products" },
          { label: "View Cart", href: "/cart" },
          { label: "CheckOut" },
        ]}
      />

      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="mt-10 grid gap-12 lg:mt-[81px] lg:grid-cols-[minmax(0,470px)_minmax(0,527px)] lg:justify-between"
      >
        {/* বিলিং তথ্য */}
        <div>
          <h1 className="font-heading text-[28px] leading-[30px] font-medium tracking-[0.04em] sm:text-[36px]">
            Billing Details
          </h1>

          <div className="mt-12 flex flex-col gap-8">
            <BillingField
              label="First Name"
              required
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register("firstName")}
            />
            <BillingField
              label="Company Name"
              autoComplete="organization"
              error={errors.companyName?.message}
              {...register("companyName")}
            />
            <BillingField
              label="Street Address"
              required
              autoComplete="street-address"
              error={errors.streetAddress?.message}
              {...register("streetAddress")}
            />
            <BillingField
              label="Apartment, floor, etc. (optional)"
              error={errors.apartment?.message}
              {...register("apartment")}
            />
            <BillingField
              label="Town/City"
              required
              autoComplete="address-level2"
              error={errors.city?.message}
              {...register("city")}
            />
            <BillingField
              label="Phone Number"
              required
              type="tel"
              autoComplete="tel"
              error={errors.phone?.message}
              {...register("phone")}
            />
            <BillingField
              label="Email Address"
              required
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <label className="mt-6 flex cursor-pointer items-center gap-4">
            <input
              type="checkbox"
              checked={saveInfo}
              onChange={(e) => setSaveInfo(e.target.checked)}
              className="peer sr-only"
            />
            <span className="flex size-6 shrink-0 items-center justify-center rounded border border-black/50 bg-white text-transparent transition peer-checked:border-red peer-checked:bg-red peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-black/40">
              <FiCheck size={16} strokeWidth={3} />
            </span>
            <span className="text-title-16">
              Save this information for faster check-out next time
            </span>
          </label>
        </div>

        {/* অর্ডারের সারাংশ */}
        <div className="lg:pt-[110px]">
          <div className="lg:max-w-[422px]">
            {rows.length === 0 ? (
              <p className="text-title-16 text-black/50">
                Your cart is empty.
              </p>
            ) : (
              <div className="flex flex-col gap-8">
                {rows.map(({ item, product }) => (
                  <div key={product.id} className="flex items-center gap-6">
                    <div className="relative size-[54px] shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="54px"
                        className="object-contain"
                      />
                    </div>
                    <span className="text-title-16 flex-1">{product.name}</span>
                    <span className="text-title-16">
                      {money(product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="text-title-16 mt-4">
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

            <div className="mt-[18px] flex flex-col gap-[34px]">
              <Radio
                label="Bank"
                checked={payment === "bank"}
                onChange={() => setPayment("bank")}
              >
                <span className="ml-auto flex items-center gap-2.5">
                  <Image
                    src="/images/payments/bkash.png"
                    alt="bKash"
                    width={41}
                    height={27}
                  />
                  <Image
                    src="/images/payments/visa.png"
                    alt="Visa"
                    width={40}
                    height={12}
                  />
                  <Image
                    src="/images/payments/mastercard.png"
                    alt="Mastercard"
                    width={40}
                    height={24}
                  />
                  <Image
                    src="/images/payments/nagad.png"
                    alt="Nagad"
                    width={40}
                    height={27}
                  />
                </span>
              </Radio>
              <Radio
                label="Cash on delivery"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
              />
            </div>
          </div>

            <div className="mt-8 flex flex-wrap gap-4 xl:flex-nowrap">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleApply();
                }
              }}
              placeholder="Coupon Code"
              aria-label="Coupon code"
              className="text-title-16 h-14 w-full min-w-0 rounded border border-black px-6 outline-none placeholder:text-black/50 xl:w-[300px] xl:shrink-0"
            />
            <button
              type="button"
              onClick={handleApply}
              className="text-title-16 h-14 shrink-0 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
            >
              Apply Coupon
            </button>
          </div>

          <button
            type="submit"
            disabled={rows.length === 0}
            className="text-title-16 mt-8 h-14 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}