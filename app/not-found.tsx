import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function NotFound() {
  return (
    <div className="container-x pt-10 pb-[100px] lg:pt-[77px] lg:pb-[140px]">
      <Breadcrumb
        highlightCurrent
        items={[{ label: "Home", href: "/" }, { label: "404 Error" }]}
      />

      <div className="mt-16 flex flex-col items-center text-center lg:mt-[141px]">
        <h1 className="font-heading text-[48px] leading-[1.05] tracking-[0.03em] sm:text-[80px] lg:text-[110px] lg:leading-[115px]">
          404 Not Found
        </h1>
        <p className="text-title-16 mt-10">
          Your visited page not found. You may go home page.
        </p>
        <Link
          href="/"
          className="text-title-16 mt-20 flex h-14 items-center rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
        >
          Back to home page
        </Link>
      </div>
    </div>
  );
}