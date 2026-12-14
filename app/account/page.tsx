import { Suspense } from "react";
import AccountView from "@/components/account/AccountView";

export const metadata = { title: "My Account | Exclusive" };

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="container-x min-h-[700px]" />}>
      <AccountView />
    </Suspense>
  );
}