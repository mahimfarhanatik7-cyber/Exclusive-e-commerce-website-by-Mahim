"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  FaApple,
  FaCamera,
  FaLaptop,
  FaPlaystation,
  FaVolumeUp,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

type Slide = {
  id: string;
  Icon: IconType;
  series: string;
  lines: [string, string];
  href: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className: string;
  };
};

const slides: Slide[] = [
  {
    id: "iphone-14",
    Icon: FaApple,
    series: "iPhone 14 Series",
    lines: ["Up to 10%", "off Voucher"],
    href: "/products?category=electronics",
    image: {
      src: "/images/hero/iphone-14.jpg",
      alt: "iPhone 14 Pro",
      width: 496,
      height: 353,
      className: "top-[15px] right-0 w-[170px] sm:w-[330px] lg:w-[360px] xl:w-[496px]",
    },
  },
  {
    id: "ps5",
    Icon: FaPlaystation,
    series: "PlayStation 5 Series",
    lines: ["Up to 20%", "off Gaming"],
    href: "/products?category=electronics",
    image: {
      src: "/images/featured/playstation-5.png",
      alt: "PlayStation 5",
      width: 720,
      height: 568,
      className: "top-16 right-2 w-[170px] sm:top-8 sm:right-8 sm:w-[300px] lg:right-[30px] lg:w-[280px] xl:right-[60px] xl:w-[360px]",
    },
  },
  {
    id: "camera",
    Icon: FaCamera,
    series: "Canon DSLR Series",
    lines: ["Up to 15%", "off Cameras"],
    href: "/products?category=electronics",
    image: {
      src: "/images/products/canon-camera.png",
      alt: "Canon DSLR camera",
      width: 500,
      height: 500,
      className: "top-16 right-2 w-[170px] sm:top-5 sm:right-8 sm:w-[300px] lg:right-[30px] lg:w-[250px] xl:right-[80px] xl:w-[300px]",
    },
  },
  {
    id: "laptop",
    Icon: FaLaptop,
    series: "ASUS Gaming Series",
    lines: ["Up to 25%", "off Laptops"],
    href: "/products?category=electronics",
    image: {
      src: "/images/products/asus-gaming-laptop.png",
      alt: "ASUS gaming laptop",
      width: 500,
      height: 500,
      className: "top-16 right-2 w-[170px] sm:top-5 sm:right-8 sm:w-[300px] lg:right-[30px] lg:w-[250px] xl:right-[80px] xl:w-[300px]",
    },
  },
  {
    id: "speaker",
    Icon: FaVolumeUp,
    series: "JBL Boombox Series",
    lines: ["Up to 30%", "off Speakers"],
    href: "/products?category=electronics",
    image: {
      src: "/images/banners/jbl-speaker.png",
      alt: "JBL Boombox speaker",
      width: 1000,
      height: 1000,
      className: "top-12 right-0 w-[180px] sm:top-0 sm:right-4 sm:w-[340px] lg:right-[20px] lg:w-[270px] xl:right-[60px] xl:w-[340px]",
    },
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // প্রতি ৫ সেকেন্ডে অটো স্লাইড (মাউস উপরে থাকলে থামবে)
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      5000,
    );
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <div
      className="relative h-[300px] overflow-hidden bg-black text-text-light sm:h-[344px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              width={slide.image.width}
              height={slide.image.height}
              priority={i === 0}
              className={`absolute h-auto max-w-none ${slide.image.className}`}
            />

            <div className="relative flex h-full flex-col px-5 pt-8 sm:px-10 sm:pt-[59px] lg:px-[65px]">
              <div className="flex items-center gap-6">
                <slide.Icon size={48} />
                <span className="text-title-16">{slide.series}</span>
              </div>

              <h2 className="font-heading mt-5 text-[26px] leading-[34px] font-semibold tracking-[0.04em] sm:text-heading-36 sm:leading-[48px] lg:text-[40px] lg:leading-[52px] xl:text-heading-48 xl:leading-[60px]">
                {slide.lines[0]}
                <br />
                {slide.lines[1]}
              </h2>

              <Link
                href={slide.href}
                tabIndex={active ? 0 : -1}
                className="text-title-16 mt-[22px] flex w-fit items-center gap-2.5 font-medium"
              >
                <span className="border-b border-text-light pb-[2px]">
                  Shop Now
                </span>
                <FiArrowRight size={24} />
              </Link>
            </div>
          </div>
        );
      })}

      {/* ডট */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`size-3 rounded-full transition ${
              i === index ? "bg-red ring-2 ring-white" : "bg-text-gray"
            }`}
          />
        ))}
      </div>
    </div>
  );
}