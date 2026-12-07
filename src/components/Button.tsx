import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

export function Button({
  href,
  children,
  variant = "gold",
  className,
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "ghost";
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300",
        variant === "gold"
          ? "bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-[0_10px_40px_-10px] shadow-gold-500/60 hover:shadow-gold-400/80 hover:-translate-y-0.5"
          : "border border-white/12 bg-white/[0.03] text-white hover:border-gold-500/50 hover:bg-gold-500/[0.06]",
        className,
      )}
    >
      {variant === "gold" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
      )}
    </Link>
  );
}
