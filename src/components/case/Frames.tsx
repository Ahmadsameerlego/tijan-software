import Image from "next/image";
import clsx from "clsx";

export function PhoneFrame({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={clsx("relative aspect-[266/592] rounded-[2.2rem] border-[6px] border-[#161d2b] bg-[#0b111c] p-[3px] shadow-2xl shadow-black/30 ring-1 ring-white/10", className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-white">
        <Image src={src} alt={alt} fill sizes="300px" className="object-cover object-top" priority={priority} />
      </div>
    </div>
  );
}

export function BrowserFrame({ src, alt, url = "fendah.com", className, priority }: { src: string; alt: string; url?: string; className?: string; priority?: boolean }) {
  return (
    <div className={clsx("overflow-hidden rounded-2xl border border-black/10 bg-[#0f1625] shadow-2xl shadow-black/30 ring-1 ring-white/10", className)}>
      <div dir="ltr" className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto rounded-md bg-white/5 px-10 py-0.5 text-[10px] text-white/50">{url}</span>
      </div>
      <div className="relative aspect-[2000/1078] bg-white">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" priority={priority} />
      </div>
    </div>
  );
}
