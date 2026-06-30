"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { navLinks, socials, brand } from "@/lib/content";
import { MenuIcon, CloseIcon } from "@/components/icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center pt-5">
      <nav
        className={cn(
          "flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "gap-6 rounded-full border border-white/10 bg-[rgba(18,18,20,0.6)] px-6 py-3 backdrop-blur-md"
            : "w-full max-w-[1512px] justify-between bg-transparent px-6 py-2 min-[811px]:px-[68px]"
        )}
      >
        <a
          href="#top"
          className="font-serif text-[26px] leading-none text-white"
          style={{ letterSpacing: "-0.01em" }}
        >
          {brand.name}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center min-[811px]:flex">
          {scrolled && <span className="mr-6 h-5 w-px bg-white/20" aria-hidden />}
          <ul className="flex items-center gap-7 text-[15px] text-white/90">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="text-white min-[811px]:hidden"
        >
          <MenuIcon className="h-7 w-7" />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-black px-6 py-5 transition-opacity duration-300 min-[811px]:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif text-[26px] text-white">{brand.name}</span>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="text-white">
            <CloseIcon className="h-7 w-7" />
          </button>
        </div>
        <ul className="mt-16 flex flex-col gap-2">
          {navLinks.map((l, i) => (
            <li key={l.label} className="border-b border-white/10 py-4">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-serif text-4xl text-white"
              >
                <span className="font-sans text-sm text-muted">{`0${i + 1}`}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex gap-6 text-sm text-muted">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="transition-colors hover:text-white">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
