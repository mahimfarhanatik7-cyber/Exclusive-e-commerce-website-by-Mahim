"use client";

import Image from "next/image";
import Link from "next/link";
import { useCountdown } from "@/hooks/useCountdown";

// Figma-র মান: ৫ দিন ২৩ ঘণ্টা ৫৯ মিনিট ৩৫ সেকেন্ড
const DEFAULT_SECONDS = ((5 * 24 + 23) * 60 + 59) * 60 + 35;

const pad = (n: number) => String(n).padStart(2, "0");

export default function MusicBanner() {
  const { days, hours, minutes, seconds } = useCountdown(
    "music-sale-end",
    DEFAULT_SECONDS,
  );
  const parts = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds],
  ] as const;

  return (
    <section className="container-x mt-[135px]">
      <div className="relative flex min-h-[500px] flex-col justify-center overflow-hidden bg-black px-6 py-12 sm:px-14 lg:py-0">
        {/* স্পিকারের পেছনের আলো */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_480px_330px_at_70%_49%,rgba(85,85,85,0.9),rgba(0,0,0,0))] lg:block"
        />

        <div className="relative z-10 flex flex-col items-start">
          <span className="text-title-16 font-semibold text-green">
            Categories
          </span>

          <h2 className="font-heading mt-[30px] text-[32px] leading-10 font-semibold tracking-[0.04em] text-text-light sm:text-heading-48 sm:leading-[60px] lg:text-[36px] lg:leading-[48px] xl:text-heading-48 xl:leading-[60px]">
            Enhance Your
            <br />
            Music Experience
          </h2>

          <div
            role="timer"
            aria-label="Offer ends in"
            className="mt-8 flex flex-wrap gap-6"
          >
            {parts.map(([label, value]) => (
              <div
                key={label}
                className="flex size-[62px] flex-col items-center justify-center rounded-full bg-white text-black"
              >
                <span className="text-title-16 leading-4 font-semibold">
                  {pad(value)}
                </span>
                <span className="text-[11px] leading-3">{label}</span>
              </div>
            ))}
          </div>

          <Link
            href="/products?category=electronics"
            className="text-title-16 mt-10 rounded bg-green px-12 py-4 font-medium text-text-light transition hover:opacity-90"
          >
            Buy Now!
          </Link>
        </div>

        <Image
          src="/images/banners/jbl-speaker-banner.png"
          alt="JBL Boombox speaker"
          width={583}
          height={343}
          className="relative mx-auto mt-8 h-auto w-[280px] sm:w-[360px] lg:absolute lg:top-[calc(50%_-_3px)] lg:right-[3%] lg:mx-0 lg:mt-0 lg:w-[44%] lg:-translate-y-1/2 xl:right-[4%] xl:w-[45%] wide:right-[4.6%] wide:w-[49.8%]"
        />
      </div>
    </section>
  );
}