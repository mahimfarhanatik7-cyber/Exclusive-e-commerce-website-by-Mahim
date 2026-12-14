import { Suspense } from "react";
import ProductsView from "@/components/products/ProductsView";

export const metadata = { title: "Shop | Exclusive" };

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-x min-h-[700px]" />}>
      <ProductsView />
    </Suspense>
  );
}