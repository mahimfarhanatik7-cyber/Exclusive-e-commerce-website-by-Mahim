import Image from "next/image";
import Link from "next/link";
import { FaRegCopyright } from "react-icons/fa";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
} from "react-icons/fi";
import ScrollToTop from "./ScrollToTop";
import SubscribeForm from "./SubscribeForm";

const account = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/login" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/products" },
];

const quickLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms Of Use", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Facebook", href: "#", Icon: FiFacebook },
  { label: "Twitter", href: "#", Icon: FiTwitter },
  { label: "Instagram", href: "#", Icon: FiInstagram },
  { label: "LinkedIn", href: "#", Icon: FiLinkedin },
];

const headingClass = "text-title-20 mb-6 font-medium";
const linkClass = "text-title-16 transition hover:opacity-70";

export default function Footer() {
  return (
    <footer className="relative bg-black text-text-light">
      <ScrollToTop />

      <div className="container-x pt-10 pb-10 md:pt-20 md:pb-[60px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-[1.2fr_1.2fr_1fr_1fr_1.1fr] wide:grid-cols-[304px_262px_210px_196px_198px] wide:gap-0">
          {/* Exclusive / Subscribe */}
          <div className="flex flex-col gap-6">
            <p className="font-heading text-heading-24 font-bold tracking-[0.03em]">
              Exclusive
            </p>
            <p className="text-title-20 font-medium">Subscribe</p>
            <div className="flex flex-col gap-4">
              <p className="text-title-16">Get 10% off your first order</p>
              <SubscribeForm />
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className={headingClass}>Support</h3>
            <div className="flex flex-col gap-4">
              <address className="text-title-16 not-italic">
                111 Bijoy sarani, Dhaka,
                <br />
                DH 1515, Bangladesh.
              </address>
              <a href="mailto:exclusive@gmail.com" className={linkClass}>
                exclusive@gmail.com
              </a>
              <a href="tel:+88015888889999" className={linkClass}>
                +88015-88888-9999
              </a>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className={headingClass}>Account</h3>
            <ul className="flex flex-col gap-4">
              {account.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className={headingClass}>Quick Link</h3>
            <ul className="flex flex-col gap-4">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className={headingClass}>Download App</h3>
            <p className="text-title-12 font-medium text-text-light/70">
              Save $3 with App New User Only
            </p>
            <div className="mt-2.5 flex gap-2.5">
              <Image
                src="/images/footer/qr-code.png"
                alt="App download QR code"
                width={80}
                height={80}
              />
              <div className="flex flex-col gap-1">
                <Link href="#">
                  <Image
                    src="/images/footer/google-play.png"
                    alt="Get it on Google Play"
                    width={108}
                    height={38}
                  />
                </Link>
                <Link href="#">
                  <Image
                    src="/images/footer/app-store.png"
                    alt="Download on the App Store"
                    width={108}
                    height={38}
                  />
                </Link>
              </div>
            </div>
            <div className="mt-[26px] flex gap-6">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition hover:opacity-70"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="text-title-16 flex h-16 items-center justify-center gap-1.5 text-text-light/40">
          <FaRegCopyright size={18} />
          <span>Copyright Rimel 2022. All right reserved</span>
        </div>
      </div>
    </footer>
  );
}