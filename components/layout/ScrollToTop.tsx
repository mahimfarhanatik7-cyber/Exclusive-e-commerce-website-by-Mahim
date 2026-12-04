"use client";

import { FiArrowUp } from "react-icons/fi";

export default function ScrollToTop() {
  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="absolute -top-[78px] right-4 flex size-[46px] items-center justify-center rounded-full bg-secondary text-black transition hover:bg-black hover:text-white md:right-10 wide:right-[89px]"
    >
      <FiArrowUp size={24} />
    </button>
  );
}