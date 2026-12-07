export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div dir="ltr" className={`relative flex overflow-hidden mask-x ${className}`}>
      <div className="flex w-max shrink-0 animate-marquee items-center gap-14 pe-14 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="whitespace-nowrap font-display text-xl font-semibold text-slate-500 transition-colors hover:text-gold-300 sm:text-2xl">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
