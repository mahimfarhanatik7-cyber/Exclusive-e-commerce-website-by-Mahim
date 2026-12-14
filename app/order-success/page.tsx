import { Suspense } from "react";
import OrderSuccess from "@/components/checkout/OrderSuccess";

export const metadata = { title: "Order Placed | Exclusive" };

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="container-x min-h-[500px]" />}>
      <OrderSuccess />
    </Suspense>
  );
}