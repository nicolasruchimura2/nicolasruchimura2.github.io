export function SectionHeader({ eyebrow, title, subtitle, aside }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="font-mono text-xs text-fg-3">{eyebrow}</p>
        <h2 className="mt-2 text-[28px] leading-9 font-medium tracking-[-0.01em] text-fg">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-[15px] leading-6 text-fg-2">{subtitle}</p>}
      </div>
      {aside}
    </div>
  );
}
