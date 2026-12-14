import type { IconType } from "react-icons";
import { LuHeadset, LuShieldCheck, LuTruck } from "react-icons/lu";

const services: { Icon: IconType; title: string; text: string }[] = [
  {
    Icon: LuTruck,
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
  },
  {
    Icon: LuHeadset,
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
  },
  {
    Icon: LuShieldCheck,
    title: "MONEY BACK GUARANTEE",
    text: "We return money within 30 days",
  },
];

export default function Services() {
  return (
    <section className="container-x mt-[140px] mb-[140px]">
      <div className="flex flex-col items-center justify-center gap-10 md:flex-row md:items-start md:gap-8 lg:gap-24">
        {services.map(({ Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-black/25">
              <span className="flex size-[58px] items-center justify-center rounded-full bg-black text-text-light">
                <Icon size={34} strokeWidth={1.5} />
              </span>
            </span>
            <h3 className="text-title-20 mt-6 font-semibold">{title}</h3>
            <p className="text-title-14 mt-2">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}