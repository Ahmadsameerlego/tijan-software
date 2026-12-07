import clsx from "clsx";
import { Reveal } from "./Reveal";

export function Section({
  id,
  className,
  children,
}: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={clsx("relative py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-[#0b1a2e] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#f7cf6b] shadow-sm dark:border-gold-500/25 dark:bg-gold-500/[0.07] dark:text-gold-300 dark:shadow-none">
      <span className="size-1.5 rounded-full bg-gold-400 shadow-[0_0_12px] shadow-gold-400" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  center,
  action,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  center?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "mb-14 flex flex-col gap-6 sm:mb-20",
        center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
      )}
    >
      <Reveal className={clsx("max-w-3xl", center && "flex flex-col items-center")}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="mt-5 text-3xl font-bold leading-[1.25] text-fg sm:text-5xl sm:leading-[1.2]">
          {title}
        </h2>
        {body && <p className="mt-5 text-base leading-8 text-muted sm:text-lg">{body}</p>}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}
