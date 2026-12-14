import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { sidebarCategories } from "@/data/categories";

export default function CategorySidebar() {
  return (
    <>
      {/* ডেস্কটপ: বাম পাশের সাইডবার */}
      <aside className="hidden w-[234px] shrink-0 border-r border-black/30 pt-10 lg:block">
        <nav aria-label="Categories">
          <ul className="flex flex-col gap-4">
            {sidebarCategories.map((cat) => (
              <li key={cat.slug} className="group relative">
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="text-title-16 flex items-center justify-between pr-3 transition hover:text-red"
                >
                  {cat.label}
                  {cat.children && <FiChevronRight size={24} />}
                </Link>

                {cat.children && (
                  <div className="absolute top-0 left-full z-20 hidden pl-2 group-focus-within:block group-hover:block">
                    <ul className="flex min-w-[200px] flex-col gap-1 rounded bg-white p-3 shadow-strong">
                      {cat.children.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            href={`/products?category=${sub.slug}`}
                            className="text-title-14 block rounded px-3 py-2 transition hover:bg-secondary hover:text-red"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* মোবাইল/ট্যাবলেট: আড়াআড়ি স্ক্রল করা চিপ */}
      <nav
        aria-label="Categories"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 py-4 lg:hidden"
      >
        {sidebarCategories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className="text-title-14 shrink-0 rounded-full border border-black/30 px-4 py-1.5 whitespace-nowrap transition hover:border-red hover:text-red"
          >
            {cat.label}
          </Link>
        ))}
      </nav>
    </>
  );
}