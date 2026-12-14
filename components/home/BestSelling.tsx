import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionTitle from "@/components/ui/SectionTitle";
import { bestSellingProducts } from "@/data/products";

export default function BestSelling() {
  return (
    <section className="container-x pt-[70px]">
      <SectionLabel>This Month</SectionLabel>

      <div className="mt-3 flex min-h-14 items-center justify-between gap-4">
        <SectionTitle>Best Selling Products</SectionTitle>
        <Link
          href="/products"
          className="text-title-16 shrink-0 rounded bg-red px-12 py-4 font-medium text-text-light transition hover:bg-red-hover"
        >
          View All
        </Link>
      </div>

      <div className="mt-[60px] grid grid-cols-2 gap-4 md:gap-[30px] lg:grid-cols-4">
        {bestSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} hideBadge />
        ))}
      </div>
    </section>
  );
}