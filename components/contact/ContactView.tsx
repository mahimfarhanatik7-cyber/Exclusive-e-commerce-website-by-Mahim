"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiMail, FiPhone } from "react-icons/fi";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validation";
import { useToast } from "@/store/toast";

const inputBase =
  "peer text-title-16 w-full rounded bg-secondary px-4 outline-none focus:ring-1 focus:ring-black/30 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red";
const overlayBase =
  "text-title-16 pointer-events-none absolute left-4 text-black/50 peer-[:not(:placeholder-shown)]:hidden";

function InfoTitle({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red text-text-light">
        {icon}
      </span>
      <h2 className="text-title-16 font-medium">{children}</h2>
    </div>
  );
}

export default function ContactView() {
  const showToast = useToast((s) => s.show);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = () => {
    showToast("Message sent! We will contact you within 24 hours.");
    reset();
  };

  const onInvalid = () => {
    showToast("Please fill in the highlighted fields");
  };

  return (
    <div className="container-x pt-10 pb-[100px] lg:pt-[77px] lg:pb-[140px]">
      <Breadcrumb
        highlightCurrent
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="mt-10 grid gap-[30px] lg:mt-[82px] lg:grid-cols-[340px_1fr]">
        {/* তথ্য */}
        <aside className="rounded bg-white px-[35px] pt-10 pb-[51px] shadow-soft">
          <InfoTitle icon={<FiPhone size={20} strokeWidth={1.5} />}>
            Call To Us
          </InfoTitle>
          <p className="text-title-14 mt-6">
            We are available 24/7, 7 days a week.
          </p>
          <p className="text-title-14 mt-4">
            Phone: <a href="tel:+8801611112222">+8801611112222</a>
          </p>

          <hr className="my-8 border-black/50" />

          <InfoTitle icon={<FiMail size={20} strokeWidth={1.5} />}>
            Write To US
          </InfoTitle>
          <p className="text-title-14 mt-6 max-w-[250px]">
            Fill out our form and we will contact you within 24 hours.
          </p>
          <p className="text-title-14 mt-4">
            Emails:{" "}
            <a href="mailto:customer@exclusive.com">customer@exclusive.com</a>
          </p>
          <p className="text-title-14 mt-4">
            Emails:{" "}
            <a href="mailto:support@exclusive.com">support@exclusive.com</a>
          </p>
        </aside>

        {/* ফর্ম */}
        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
          className="rounded bg-white px-8 py-10 shadow-soft"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <div className="relative">
                <input
                  {...register("name")}
                  placeholder=" "
                  aria-label="Your Name"
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  className={`${inputBase} h-[50px]`}
                />
                <span className={`${overlayBase} top-[13px]`}>
                  Your Name <span className="text-red/60">*</span>
                </span>
              </div>
              {errors.name && (
                <p role="alert" className="text-title-12 mt-1 text-red">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  {...register("email")}
                  type="email"
                  placeholder=" "
                  aria-label="Your Email"
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  className={`${inputBase} h-[50px]`}
                />
                <span className={`${overlayBase} top-[13px]`}>
                  Your Email <span className="text-red/60">*</span>
                </span>
              </div>
              {errors.email && (
                <p role="alert" className="text-title-12 mt-1 text-red">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder=" "
                  aria-label="Your Phone"
                  autoComplete="tel"
                  aria-invalid={errors.phone ? true : undefined}
                  className={`${inputBase} h-[50px]`}
                />
                <span className={`${overlayBase} top-[13px]`}>
                  Your Phone <span className="text-red/60">*</span>
                </span>
              </div>
              {errors.phone && (
                <p role="alert" className="text-title-12 mt-1 text-red">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="relative mt-8">
            <textarea
              {...register("message")}
              placeholder=" "
              aria-label="Your Message"
              className={`${inputBase} block h-[208px] resize-none py-3`}
            />
            <span className={`${overlayBase} top-3`}>Your Message</span>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="text-title-16 h-14 rounded bg-red px-12 font-medium text-text-light transition hover:bg-red-hover"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}