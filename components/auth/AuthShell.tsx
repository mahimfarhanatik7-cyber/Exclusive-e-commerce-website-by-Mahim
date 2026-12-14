import Image from "next/image";

export default function AuthShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8 mb-[100px] lg:mt-[58px] lg:mb-[140px] lg:grid lg:grid-cols-2 wide:grid-cols-[805px_1fr]">
      <div className="relative hidden aspect-[805/780] overflow-hidden rounded-r bg-[#cbe4e8] lg:block">
        <Image
          src="/images/auth/signup-login.jpg"
          alt="Shopping cart with a phone and shopping bags"
          width={1059}
          height={706}
          priority
          sizes="805px"
          className="absolute bottom-0 -left-[12.4%] h-auto w-[131.6%] max-w-none"
        />
      </div>

      <div className="flex items-center px-4 sm:px-8 lg:justify-center wide:justify-start wide:pl-[129px]">
        <div className="w-full max-w-[370px]">{children}</div>
      </div>
    </div>
  );
}