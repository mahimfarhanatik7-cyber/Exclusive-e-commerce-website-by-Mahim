import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionTitle from "@/components/ui/SectionTitle";

const glow =
  "bg-black bg-[radial-gradient(circle_at_50%_50%,rgba(95,95,95,0.5),rgba(0,0,0,0)_70%)]";

function ShopNow({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="text-title-16 w-fit border-b border-text-light pb-px font-medium"
    >
      Shop Now
    </Link>
  );
}

export default function NewArrival() {
  return (
    <section className="container-x mt-[138px]">
      <SectionLabel>Featured</SectionLabel>
      <div className="mt-4 flex min-h-12 items-center">
        <SectionTitle>New Arrival</SectionTitle>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-[30px] text-text-light lg:grid-cols-4">
        {/* PlayStation 5 */}
        <article className="relative col-span-2 aspect-[570/600] overflow-hidden rounded bg-black lg:row-span-2">
          <Image
            src="/images/featured/playstation-5.png"
            alt="PlayStation 5"
            width={720}
            height={568}
            className="absolute bottom-0 -left-[13.16%] h-auto w-[120.7%] max-w-none"
          />
          <div className="absolute bottom-6 left-6 z-10 flex flex-col gap-4 sm:bottom-8 sm:left-8">
            <h3 className="font-heading text-[24px] leading-6 font-semibold tracking-[0.04em]">
              PlayStation 5
            </h3>
            <p className="text-title-14 max-w-[242px]">
              Black and White version of the PS5 coming out on sale.
            </p>
            <ShopNow href="/products?category=gaming" />
          </div>
        </article>

        {/* Women's Collections */}
        <article className="relative col-span-2 aspect-[570/285] overflow-hidden rounded bg-[#0d0d0d]">
          <Image
            src="/images/featured/women-collection.jpg"
            alt="Women’s Collections"
            width={431}
            height={288}
            className="absolute top-0 right-0 h-auto w-[75.6%] max-w-none -scale-x-100"
          />
          <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-2 sm:bottom-6 sm:left-6 sm:gap-4">
            <h3 className="font-heading text-[20px] leading-6 font-semibold tracking-[0.04em] sm:text-[24px]">
              Women’s Collections
            </h3>
            <p className="text-title-14 max-w-[242px]">
              Featured woman collections that give you another vibe.
            </p>
            <ShopNow href="/products?category=womens-fashion" />
          </div>
        </article>

        {/* Speakers */}
        <article
          className={`relative aspect-[270/285] overflow-hidden rounded ${glow}`}
        >
          <Image
            src="/images/featured/speakers.png"
            alt="Amazon wireless speakers"
            width={405}
            height={269}
            className="absolute top-[5.3%] -left-[10.7%] h-auto w-[150%] max-w-none"
          />
          <div className="absolute bottom-3 left-3 z-10 flex flex-col gap-2 sm:bottom-6 sm:left-6">
            <h3 className="font-heading text-[18px] leading-6 font-semibold tracking-[0.04em] sm:text-[24px]">
              Speakers
            </h3>
            <p className="text-title-14 hidden sm:block">
              Amazon wireless speakers
            </p>
            <ShopNow href="/products?category=electronics" />
          </div>
        </article>

        {/* Perfume */}
        <article
          className={`relative aspect-[270/285] overflow-hidden rounded ${glow}`}
        >
          <Image
            src="/images/featured/perfume.png"
            alt="Gucci Intense Oud perfume"
            width={240}
            height={242}
            className="absolute top-[7%] left-[5.2%] h-auto w-[88.9%] max-w-none"
          />
          <div className="absolute bottom-3 left-3 z-10 flex flex-col gap-2 sm:bottom-6 sm:left-6">
            <h3 className="font-heading text-[18px] leading-6 font-semibold tracking-[0.04em] sm:text-[24px]">
              Perfume
            </h3>
            <p className="text-title-14 hidden sm:block">
              GUCCI INTENSE OUD EDP
            </p>
            <ShopNow href="/products?category=health-beauty" />
          </div>
        </article>
      </div>
    </section>
  );
}