"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCarousel() {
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

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const first = t.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({
      left: direction * ((first?.offsetWidth ?? 270) + gap),
      behavior: "smooth",
    });
  }, []);

  return { trackRef, canPrev, canNext, update, scrollByCard };
}