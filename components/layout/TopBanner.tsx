import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";

export default function TopBanner() {
  return (
    <div className="bg-black text-text-light">
      <div className="container-x">
        <div className="relative flex min-h-12 items-center justify-center py-2 text-center">
          <p className="text-title-12 sm:text-title-14">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
            <Link
              href="/products"
              className="font-semibold underline underline-offset-4"
            >
              ShopNow
            </Link>
          </p>

          <div className="text-title-14 absolute right-0 hidden items-center gap-2 lg:flex">
            English
            <FiChevronDown size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}