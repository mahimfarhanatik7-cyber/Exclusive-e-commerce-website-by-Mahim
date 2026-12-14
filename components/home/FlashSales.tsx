"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ProductCard from "@/components/shop/ProductCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { flashSaleProducts } from "@/data/products";
import { useCountdown } from "@/hooks/useCountdown";

// Figma-র মান: ৩ দিন ২৩ ঘণ্টা ১৯ মিনিট ৫৬ সেকেন্ড
const DEFAULT_SECONDS = ((3 * 24 + 23) * 60 + 19) * 60 + 56;

const pad = (n: number) => String(n).padStart(2, "0");

function Countdown({ className = "" }: { className?: string }) {
  const { days, hours, minutes, seconds } = useCountdown(
    "flash-sale-end",
    DEFAULT_SECONDS,
  );
  const parts = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds],
  ] as const;

  return (
    <div
      role="timer"
      aria-label="Flash sale ends in"
      className={`flex items-end gap-3 sm:gap-[17px] ${className}`}
    >
      {parts.map(([label, value], i) => (
        <Fragment key={label}>
          {i > 0 && (
            <span className="flex h-[30px] flex-col items-center justify-center gap-2.5 pb-1">
              <span className="size-1 rounded-full bg-red/70" />
              <span className="size-1 rounded-full bg-red/70" />
            </span>
          )}
          <div className="flex flex-col">
            <span className="text-title-12 font-medium">{label}</span>
            <span className="font-heading text-heading-32 mt-1 leading-[30px] font-bold tracking-[0.04em]">
              {pad(value)}
            </span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export default function FlashSales() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setCanPrev(t.scrollLeft > 4);
    setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const observer = new ResizeObserver(update);
    observer.observe(t);
    return () => observer.disconnect();
  }, [update]);

  const scrollByCard = (direction: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const first = t.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({
      left: direction * ((first?.offsetWidth ?? 270) + gap),
      behavior: "smooth",
    });
  };

  const arrowClass =
    "flex size-[46px] items-center justify-center rounded-full bg-secondary transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-secondary disabled:hover:text-black";

  return (
    <section className="container-x mt-12 lg:mt-[140px]">
      <SectionLabel>Today’s</SectionLabel>

        <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4 lg:h-12 lg:flex-nowrap xl:gap-x-[87px]">
        <h2 className="font-heading text-heading-36 leading-[48px] font-semibold tracking-[0.04em]">
          Flash Sales
        </h2>

        <Countdown className="lg:mb-[7px]" />

        <div className="ml-auto flex gap-2 lg:mb-[9px]">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous products"
            className={arrowClass}
          >
            <FiArrowLeft size={24} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next products"
            className={arrowClass}
          >
            <FiArrowRight size={24} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        className="mt-[31px] flex snap-x snap-mandatory gap-(--gap) overflow-x-auto scroll-smooth [--gap:16px] [scrollbar-width:none] md:[--gap:30px] [&::-webkit-scrollbar]:hidden"
      >
        {flashSaleProducts.map((product) => (
          <div
            key={product.id}
            className="shrink-0 basis-[70%] snap-start sm:basis-[calc((100%_-_var(--gap))/2)] lg:basis-[calc((100%_-_2_*_var(--gap))/3)] xl:basis-[calc((100%_-_3_*_var(--gap))/4)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="mt-[58px] flex justify-center">
        <Link
          href="/products"
          className="text-title-16 rounded bg-red px-12 py-4 font-medium text-text-light transition hover:bg-red-hover"
        >
          View All Products
        </Link>
      </div>

      <hr className="mt-[60px] border-black/30" />
    </section>
  );
}