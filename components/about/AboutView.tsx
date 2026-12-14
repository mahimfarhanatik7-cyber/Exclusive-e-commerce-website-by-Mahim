import Image from "next/image";
import { FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import { LuDollarSign, LuGift, LuStore, LuWallet } from "react-icons/lu";
import Services from "@/components/home/Services";
import Breadcrumb from "@/components/ui/Breadcrumb";

const stats = [
  { Icon: LuStore, value: "10.5k", label: "Sellers active on our site" },
  { Icon: LuDollarSign, value: "33k", label: "Monthly Product Sale" },
  { Icon: LuGift, value: "45.5k", label: "Customers active on our site" },
  { Icon: LuWallet, value: "25k", label: "Annual gross sale on our site" },
];

/** top ও width Figma-র ৩৭০×৪৩০ বাক্সের শতাংশ */
const team = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/images/about/team-1.png",
    size: [700, 1182] as const,
    top: 9.3,
    width: 63.8,
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image: "/images/about/team-2.png",
    size: [423, 590] as const,
    top: 7.7,
    width: 79.5,
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image: "/images/about/team-3.png",
    size: [700, 1390] as const,
    top: 9.1,
    width: 88.1,
  },
];

export default function AboutView() {
  return (
    <div>
      <div className="container-x pt-10 lg:pt-[77px]">
        <Breadcrumb
          highlightCurrent
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
        />
      </div>

      {/* Our Story */}
      <section className="relative mt-10 lg:mt-11">
        <div className="container-x lg:flex lg:min-h-[608px] lg:items-center">
            <div className="max-w-[525px] lg:max-w-[min(525px,calc(50vw_-_75px))]">
            <h1 className="font-heading text-[40px] leading-[48px] font-semibold tracking-[0.03em] sm:text-[54px] sm:leading-[64px]">
              Our Story
            </h1>
            <p className="mt-10 text-[16px] leading-[26px]">
              Launched in 2015, Exclusive is South Asia’s premier online
              shopping marketplace with an active presence in Bangladesh.
              Supported by wide range of tailored marketing, data and service
              solutions, Exclusive has 10,500 sellers and 300 brands and serves
              3 millions customers across the region.
            </p>
            <p className="mt-6 text-[16px] leading-[26px]">
              Exclusive has more than 1 Million products to offer, growing very
              fast. Exclusive offers a diverse assortment in categories ranging
              from consumer.
            </p>
          </div>

          {/* মোবাইল/ট্যাবলেটে ছবি লেখার নিচে */}
          <div className="relative mt-8 aspect-[3/2] w-full overflow-hidden rounded lg:hidden">
            <Image
              src="/images/about/about-hero.jpg"
              alt="Two women shopping"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* ডেস্কটপে ছবি ডান কিনারা পর্যন্ত */}
        <div className="absolute inset-y-0 right-0 left-[calc(50%+15px)] hidden overflow-hidden rounded-l lg:block">
          <Image
            src="/images/about/about-hero.jpg"
            alt="Two women shopping"
            fill
            priority
            sizes="50vw"
            className="object-cover object-[36.5%_50%]"
          />
        </div>
      </section>

      {/* পরিসংখ্যান */}
      <section className="container-x mt-16 lg:mt-[140px]">
        <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ Icon, value, label }) => (
            <div
              key={value}
              className="group flex h-[230px] flex-col items-center rounded border border-black/30 bg-white pt-[30px] transition hover:border-red hover:bg-red hover:text-text-light hover:shadow-strong"
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-black/25 transition group-hover:bg-white/30">
                <span className="flex size-[58px] items-center justify-center rounded-full bg-black text-text-light transition group-hover:bg-white group-hover:text-black">
                  <Icon size={32} strokeWidth={1.5} />
                </span>
              </span>
              <p className="font-heading mt-[22px] text-[32px] leading-[30px] font-bold tracking-[0.04em]">
                {value}
              </p>
              <p className="text-title-16 mt-3.5">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* টিম */}
      <section className="container-x mt-16 mb-[52px] lg:mt-[140px]">
        <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <article key={member.name}>
              <div className="relative aspect-[370/430] overflow-hidden rounded bg-secondary">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={member.size[0]}
                  height={member.size[1]}
                  sizes="370px"
                  className="absolute left-1/2 max-w-none -translate-x-1/2"
                  style={{
                    top: `${member.top}%`,
                    width: `${member.width}%`,
                    height: "auto",
                  }}
                />
              </div>
              <h2 className="font-heading text-heading-32 mt-8 font-medium tracking-[0.04em]">
                {member.name}
              </h2>
              <p className="text-title-16 mt-2">{member.role}</p>
              <div className="mt-4 flex gap-4">
                <a href="#" aria-label={`${member.name} on Twitter`}>
                  <FiTwitter size={24} />
                </a>
                <a href="#" aria-label={`${member.name} on Instagram`}>
                  <FiInstagram size={24} />
                </a>
                <a href="#" aria-label={`${member.name} on LinkedIn`}>
                  <FiLinkedin size={24} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Services />
    </div>
  );
}