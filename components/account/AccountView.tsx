"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { useAuthHydrated } from "@/hooks/useAuthHydrated";
import { useShopHydrated } from "@/hooks/useShopHydrated";
import { money } from "@/lib/cart";
import { profileSchema, type ProfileValues } from "@/lib/validation";
import { useAuth, type User } from "@/store/auth";
import { useShop } from "@/store/shop";
import { useToast } from "@/store/toast";

type Section =
  | "profile"
  | "address"
  | "payment"
  | "orders"
  | "returns"
  | "cancellations"
  | "reviews";

const TITLES: Record<Section, string> = {
  profile: "Edit Your Profile",
  address: "Address Book",
  payment: "My Payment Options",
  orders: "My Orders",
  returns: "My Returns",
  cancellations: "My Cancellations",
  reviews: "My Reviews",
};

const isSection = (v: string | null): v is Section =>
  v !== null && v in TITLES;

function NavLink({
  section,
  current,
  children,
  heading = false,
}: {
  section: Section;
  current: Section;
  children: React.ReactNode;
  heading?: boolean;
}) {
  const active = section === current;
  return (
    <Link
      href={`/account?section=${section}`}
      className={`text-title-16 block transition hover:text-red ${
        heading ? "font-medium" : "pl-[35px]"
      } ${active ? "text-red" : heading ? "" : "text-black/50"}`}
    >
      {children}
    </Link>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div>
      <p className="text-title-16 text-black/50">{text}</p>
      <Link
        href="/products"
        className="text-title-16 mt-6 inline-flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
      >
        Continue Shopping
      </Link>
    </div>
  );
}

function PField({
  label,
  error,
  className = "",
  ...props
}: React.ComponentProps<"input"> & { label?: string; error?: string }) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="text-title-16 mb-2 block">{label}</span>}
      <input
        {...props}
        aria-invalid={error ? true : undefined}
        className="text-title-16 h-[50px] w-full rounded bg-secondary px-4 text-black/70 outline-none placeholder:text-black/50 focus:ring-1 focus:ring-black/30 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red"
      />
      {error && (
        <span role="alert" className="text-title-12 mt-1 block text-red">
          {error}
        </span>
      )}
    </label>
  );
}

function profileDefaults(user: User): ProfileValues {
  const [first = "", ...rest] = user.name.split(" ");
  return {
    firstName: first,
    lastName: rest.join(" "),
    email: user.email ?? (user.contact.includes("@") ? user.contact : ""),
    address: user.address ?? "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };
}

function ProfilePanel({ user }: { user: User }) {
  const updateProfile = useAuth((s) => s.updateProfile);
  const showToast = useToast((s) => s.show);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profileDefaults(user),
  });

  useEffect(() => {
    reset(profileDefaults(user));
  }, [user, reset]);

  const onSubmit = async (values: ProfileValues) => {
    const result = await updateProfile({
      firstName: values.firstName,
      lastName: values.lastName ?? "",
      email: values.email,
      address: values.address ?? "",
      currentPassword: values.currentPassword ?? "",
      newPassword: values.newPassword ?? "",
    });
    if (!result.ok) {
      showToast(result.error);
      return;
    }
    showToast("Profile updated successfully");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, () =>
        showToast("Please check the highlighted fields"),
      )}
      noValidate
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-x-[50px]">
        <PField
          label="First Name"
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register("firstName")}
        />
        <PField
          label="Last Name"
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...register("lastName")}
        />
        <PField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <PField
          label="Address"
          autoComplete="street-address"
          error={errors.address?.message}
          {...register("address")}
        />
      </div>

      <p className="text-title-16 mt-6">Password Changes</p>
      <div className="mt-2 flex flex-col gap-4">
        <PField
          type="password"
          placeholder="Current Password"
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />
        <PField
          type="password"
          placeholder="New Password"
          autoComplete="new-password"
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <PField
          type="password"
          placeholder="Confirm New Password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </div>

      <div className="mt-6 flex items-center justify-end gap-8">
        <button
          type="button"
          onClick={() => reset(profileDefaults(user))}
          className="text-title-16 transition hover:text-red"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="text-title-16 h-14 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover disabled:opacity-60"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}

function AddressPanel({ user }: { user: User }) {
  const billing = useShop((s) => s.savedBilling);

  if (!user.address && !billing) {
    return (
      <div>
        <p className="text-title-16 text-black/50">
          No saved address yet. Add one in your profile or at checkout.
        </p>
        <Link
          href="/account?section=profile"
          className="text-title-16 mt-6 inline-flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
        >
          Edit Profile
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {user.address && (
        <div className="text-title-16 rounded border border-black/30 p-6">
          <p className="font-medium">Profile address</p>
          <p className="mt-2 text-black/70">{user.address}</p>
        </div>
      )}
      {billing && (
        <div className="text-title-16 rounded border border-black/30 p-6">
          <p className="font-medium">Billing address</p>
          <p className="mt-2 text-black/70">
            {billing.firstName}
            {billing.companyName && `, ${billing.companyName}`}
            <br />
            {billing.streetAddress}
            {billing.apartment && `, ${billing.apartment}`}
            <br />
            {billing.city}
            <br />
            {billing.phone} · {billing.email}
          </p>
        </div>
      )}
    </div>
  );
}

function PaymentPanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-title-16 rounded border border-black/30 p-6">
        <p className="font-medium">Cash on delivery</p>
        <p className="mt-1 text-black/70">
          Pay in cash when your order is delivered.
        </p>
      </div>
      <div className="text-title-16 rounded border border-black/30 p-6">
        <p className="font-medium">Bank / Mobile banking</p>
        <p className="mt-1 text-black/70">We accept these at checkout:</p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Image src="/images/payments/bkash.png" alt="bKash" width={41} height={27} />
          <Image src="/images/payments/visa.png" alt="Visa" width={40} height={12} />
          <Image src="/images/payments/mastercard.png" alt="Mastercard" width={40} height={24} />
          <Image src="/images/payments/nagad.png" alt="Nagad" width={40} height={27} />
        </div>
      </div>
    </div>
  );
}

function OrdersPanel({ onlyCancelled = false }: { onlyCancelled?: boolean }) {
  const orders = useShop((s) => s.orders);
  const cancelOrder = useShop((s) => s.cancelOrder);
  const showToast = useToast((s) => s.show);

  const list = onlyCancelled
    ? orders.filter((o) => o.status === "Cancelled")
    : orders;

  if (list.length === 0) {
    return (
      <Empty
        text={
          onlyCancelled
            ? "You have no cancelled orders."
            : "You have not placed any orders yet."
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {list.map((order) => (
        <article
          key={order.id}
          className="rounded border border-black/30 p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-title-16 font-medium">Order {order.id}</p>
              <p className="text-title-12 text-black/50">
                {new Date(order.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <span
              className={`text-title-12 rounded px-3 py-1 text-text-light ${
                order.status === "Cancelled" ? "bg-black/60" : "bg-red"
              }`}
            >
              {order.status}
            </span>
          </div>

          <ul className="mt-4 flex flex-col gap-3">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center gap-4">
                <div className="relative size-[54px] shrink-0 rounded bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="54px"
                    className="object-contain p-1"
                  />
                </div>
                <span className="text-title-14 flex-1">
                  {item.name} × {item.quantity}
                </span>
                <span className="text-title-14">
                  {money(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/30 pt-4">
            <p className="text-title-16 font-medium">
              Total: {money(order.total)}
            </p>
            {order.status === "Processing" && (
              <button
                type="button"
                onClick={() => {
                  cancelOrder(order.id);
                  showToast(`Order ${order.id} cancelled`);
                }}
                className="text-title-14 rounded border border-black/50 px-6 py-2 font-medium transition hover:bg-black hover:text-white"
              >
                Cancel Order
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function AccountView() {
  const shopReady = useShopHydrated();
  const authReady = useAuthHydrated();
  const user = useAuth((s) => s.user);
  const params = useSearchParams();
  const raw = params.get("section");
  const section: Section = isSection(raw) ? raw : "profile";

  if (!shopReady || !authReady) {
    return <div className="container-x min-h-[700px]" />;
  }

  if (!user) {
    return (
      <div className="container-x py-[100px] text-center lg:py-[140px]">
        <h1 className="font-heading text-[28px] font-medium tracking-[0.04em] sm:text-[36px]">
          Please log in
        </h1>
        <p className="text-title-16 mt-4 text-black/60">
          You need an account to see this page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/login"
            className="text-title-16 flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="text-title-16 flex h-14 items-center rounded border border-black/50 px-12 font-medium transition hover:bg-black hover:text-white"
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x pt-10 pb-[100px] lg:pt-[77px] lg:pb-[140px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb
          highlightCurrent
          items={[{ label: "Home", href: "/" }, { label: "My Account" }]}
        />
        <p className="text-title-14">
          Welcome! <span className="text-red">{user.name}</span>
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:mt-[81px] lg:grid-cols-[300px_1fr] lg:gap-0">
        {/* সাইডবার */}
        <nav aria-label="Account" className="lg:pt-0">
          <NavLink section="profile" current={section} heading>
            Manage My Account
          </NavLink>
          <ul className="mt-4 flex flex-col gap-2">
            <li><NavLink section="profile" current={section}>My Profile</NavLink></li>
            <li><NavLink section="address" current={section}>Address Book</NavLink></li>
            <li><NavLink section="payment" current={section}>My Payment Options</NavLink></li>
          </ul>

          <div className="mt-6">
            <NavLink section="orders" current={section} heading>
              My Orders
            </NavLink>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            <li><NavLink section="returns" current={section}>My Returns</NavLink></li>
            <li><NavLink section="cancellations" current={section}>My Cancellations</NavLink></li>
          </ul>

          <Link
            href="/wishlist"
            className="text-title-16 mt-4 block font-medium transition hover:text-red"
          >
            My WishList
          </Link>
        </nav>

        {/* প্যানেল */}
        <section className="rounded bg-white px-6 py-10 shadow-soft sm:px-10 lg:px-20">
          <h1 className="text-title-20 mb-4 font-medium text-red">
            {TITLES[section]}
          </h1>

          {section === "profile" && <ProfilePanel user={user} />}
          {section === "address" && <AddressPanel user={user} />}
          {section === "payment" && <PaymentPanel />}
          {section === "orders" && <OrdersPanel />}
          {section === "cancellations" && <OrdersPanel onlyCancelled />}
          {section === "returns" && (
            <Empty text="You have no return requests." />
          )}
          {section === "reviews" && (
            <Empty text="You have not written any reviews yet." />
          )}
        </section>
      </div>
    </div>
  );
}