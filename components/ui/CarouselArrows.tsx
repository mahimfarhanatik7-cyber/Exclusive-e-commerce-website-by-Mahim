import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const arrowClass =
  "flex size-[46px] items-center justify-center rounded-full bg-secondary transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-secondary disabled:hover:text-black";

export default function CarouselArrows({
  canPrev,
  canNext,
  onPrev,
  onNext,
  className = "",
}: {
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={`flex gap-2 ${className}`}>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous"
        className={arrowClass}
      >
        <FiArrowLeft size={24} />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next"
        className={arrowClass}
      >
        <FiArrowRight size={24} />
      </button>
    </div>
  );
}