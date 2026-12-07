import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 pt-32 text-center">
      <div>
        <Image src="/brand/crown.png" alt="" width={393} height={295} className="mx-auto w-28 opacity-80" />
        <h1 className="mt-8 font-display text-7xl font-black text-gold-gradient">404</h1>
        <p className="mt-4 text-slate-400">الصفحة غير موجودة · Page not found</p>
        <Link href="/ar" className="mt-8 inline-block rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-ink-950">الرئيسية · Home</Link>
      </div>
    </section>
  );
}
