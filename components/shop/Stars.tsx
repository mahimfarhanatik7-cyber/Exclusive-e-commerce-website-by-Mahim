import { FaStar } from "react-icons/fa";

export default function Stars({
  rating,
  size = 16,
}: {
  rating: number;
  size?: number;
}) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span
            key={i}
            className="relative inline-block"
            style={{ width: size, height: size }}
          >
            <FaStar size={size} className="absolute inset-0 text-[#bfbfbf]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
            <FaStar size={size} className="text-[#ffad33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}