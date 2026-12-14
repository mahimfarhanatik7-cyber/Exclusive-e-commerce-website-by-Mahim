"use client";

import Link from "next/link";
import { useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import CarouselArrows from "@/components/ui/CarouselArrows";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionTitle from "@/components/ui/SectionTitle";
import { exploreProducts } from "@/data/products";

const PAGE_SIZE = 8;
const PAGES = Math.ceil(exploreProducts.length / PAGE_SIZE);

export default function ExploreProducts() {
  const [page, setPage] = useState(0);
  const visible = exploreProducts.slice(
    page * PAGE_SIZE,
    (page + 1) * PAGE_SIZE,
  );

  return (
    <section className="container-x mt-[70px]">
      <SectionLabel>Our Products</SectionLabel>

      <div className="mt-4 flex items-center justify-between gap-4">
        <SectionTitle>Explore Our Products</SectionTitle>
        <CarouselArrows
          canPrev={page > 0}
          canNext={page < PAGES - 1}
          onPrev={() => setPage((p) => p - 1)}
          onNext={() => setPage((p) => p + 1)}
        />
      </div>

      <div
        key={page}
        className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] md:gap-y-[60px] lg:grid-cols-4"
      >
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} variant="inline" />
        ))}
      </div>

      <div className="mt-[60px] flex justify-center">
        <Link
          href="/products"
          className="text-title-16 rounded bg-red px-12 py-4 font-medium text-text-light transition hover:bg-red-hover"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}