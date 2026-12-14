export default function SectionLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-10 w-5 rounded bg-red" />
      <span className="text-title-16 font-semibold text-red">{children}</span>
    </div>
  );
}