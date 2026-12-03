export default function SectionHeading({
  number,
  children,
  id,
  draw,
}: {
  number: number;
  children: React.ReactNode;
  id?: string;
  draw?: string;
}) {
  return (
    <h2 id={id} className="relative mb-3 flex gap-2 pb-1.5 text-base font-extrabold">
      <span className="tabular-nums">{number}</span>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-ink ${draw ? `animate-enter-draw ${draw}` : ""}`}
      />
    </h2>
  );
}
