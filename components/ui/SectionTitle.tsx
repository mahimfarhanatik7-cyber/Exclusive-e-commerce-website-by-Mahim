export default function SectionTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="font-heading text-[28px] leading-10 font-semibold tracking-[0.04em] sm:text-heading-36 sm:leading-[48px]">
      {children}
    </h2>
  );
}