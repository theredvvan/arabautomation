"use client";

import { hero } from "@/lib/content";
import { ArrowRightIcon } from "@/components/icons";

export function HeroSection() {
  const words = hero.title.split(" ");
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src="/videos/herovideo.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      {/* dark overlay to keep text legible over the video */}
      <div className="absolute inset-0 z-[1] bg-black/40" aria-hidden />

      <div className="container-vence relative z-10 flex flex-col items-center text-center">
        <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.22em] text-white/70 md:text-[13px]">
          {hero.eyebrow}
        </p>
        <h1
          className="max-w-[820px] font-serif text-[clamp(38px,6.2vw,62px)] font-normal leading-[1.03] text-white"
          style={{ letterSpacing: "-0.04em" }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              className="hero-word inline-block"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[640px] text-[18px] font-medium leading-[1.3] text-white md:text-[20px]">
          {hero.subtitle}
        </p>

        <div className="mt-9 flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-[9px] bg-white px-[18px] py-3 text-[15px] font-medium text-black transition-transform hover:-translate-y-0.5"
          >
            {hero.primaryCta}
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-[9px] bg-white/10 px-[18px] py-3 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            {hero.secondaryCta}
          </a>
        </div>
      </div>

      <style jsx>{`
        .hero-word {
          opacity: 0;
          filter: blur(12px);
          transform: translateY(8px);
          animation: heroReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes heroReveal {
          to {
            opacity: 1;
            filter: blur(0);
            transform: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-word {
            opacity: 1;
            filter: none;
            transform: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
