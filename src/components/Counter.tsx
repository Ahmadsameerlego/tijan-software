"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Counter({ to, suffix = "", lang }: { to: number; suffix?: string; lang: "ar" | "en" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  void lang;
  const fmt = new Intl.NumberFormat("en-US");
  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {fmt.format(v)}
      {suffix}
    </span>
  );
}
