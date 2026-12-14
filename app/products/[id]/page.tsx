import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductDetails from "@/components/products/ProductDetails";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

async function ProductContent({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return <ProductDetails key={product.id} product={product} />;
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="container-x min-h-[900px]" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}