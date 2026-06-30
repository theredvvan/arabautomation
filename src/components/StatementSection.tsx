"use client";

import { useEffect, useRef, useState } from "react";
import { statement } from "@/lib/content";

export function StatementSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const words = statement.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block enters from bottom, 1 once it has scrolled up past ~60% of viewport
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const active = progress * words.length;

  return (
    <section className="container-vence py-28 md:py-40">
      <div ref={ref} className="mx-auto max-w-[1100px] text-center">
        <p
          className="font-serif text-[clamp(28px,4.6vw,52px)] font-normal leading-[1.12]"
          style={{ letterSpacing: "-0.03em" }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              style={{
                color: i < active ? "#ffffff" : "rgba(255,255,255,0.18)",
                transition: "color 0.25s ease",
              }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
