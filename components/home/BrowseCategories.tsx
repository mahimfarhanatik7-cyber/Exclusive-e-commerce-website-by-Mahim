"use client";

import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuCamera,
  LuGamepad2,
  LuHeadphones,
  LuMonitor,
  LuSmartphone,
  LuWatch,
} from "react-icons/lu";
import CarouselArrows from "@/components/ui/CarouselArrows";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionTitle from "@/components/ui/SectionTitle";
import { useCarousel } from "@/hooks/useCarousel";

const categories: { label: string; slug: string; Icon: IconType }[] = [
  { label: "Phones", slug: "phones", Icon: LuSmartphone },
  { label: "Computers", slug: "computers", Icon: LuMonitor },
  { label: "SmartWatch", slug: "smartwatch", Icon: LuWatch },
  { label: "Camera", slug: "camera", Icon: LuCamera },
  { label: "HeadPhones", slug: "headphones", Icon: LuHeadphones },
  { label: "Gaming", slug: "gaming", Icon: LuGamepad2 },
];

export default function BrowseCategories() {
  const { trackRef, canPrev, canNext, update, scrollByCard } = useCarousel();

  return (
    <section className="container-x pt-20">
      <SectionLabel>Categories</SectionLabel>

      <div className="mt-4 flex items-center justify-between gap-4">
        <SectionTitle>Browse By Category</SectionTitle>
        <CarouselArrows
          canPrev={canPrev}
          canNext={canNext}
          onPrev={() => scrollByCard(-1)}
          onNext={() => scrollByCard(1)}
        />
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        className="mt-16 flex snap-x snap-mandatory gap-(--gap) overflow-x-auto scroll-smooth [--gap:16px] [scrollbar-width:none] md:[--gap:30px] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map(({ label, slug, Icon }) => (
          <Link
            key={slug}
            href={`/products?category=${slug}`}
            className="text-title-16 flex h-[145px] shrink-0 basis-[calc((100%_-_var(--gap))/2)] snap-start flex-col items-center justify-center gap-4 rounded border border-black/30 transition hover:border-red hover:bg-red hover:text-text-light sm:basis-[calc((100%_-_2_*_var(--gap))/3)] lg:basis-[calc((100%_-_4_*_var(--gap))/5)] xl:basis-[calc((100%_-_5_*_var(--gap))/6)]"
          >
            <Icon size={56} strokeWidth={1.5} />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <hr className="mt-[70px] border-black/30" />
    </section>
  );
}