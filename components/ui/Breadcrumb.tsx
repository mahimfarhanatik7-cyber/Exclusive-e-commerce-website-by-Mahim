import Link from "next/link";

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({
  items,
  highlightCurrent = false,
}: {
  items: Crumb[];
  highlightCurrent?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-title-14 flex flex-wrap items-center gap-3 text-black/50"
    >
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden>/</span>}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-black">
              {item.label}
            </Link>
          ) : (
            <span
              aria-current="page"
              className={highlightCurrent ? "text-black" : undefined}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}