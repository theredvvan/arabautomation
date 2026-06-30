import type { SVGProps } from "react";

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuoteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 24" fill="currentColor" {...props}>
      <path d="M0 24V13.2C0 5.9 4.6 1 12 0l1.2 3.3C9 4.6 6.6 7 6.4 10.4H12V24H0Zm18.8 0V13.2C18.8 5.9 23.4 1 30.8 0L32 3.3c-4.2 1.3-6.6 3.7-6.8 7.1H30.8V24H18.8Z" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path d="M3 8h18M3 16h18" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

/* ---- Client & Partner logos (monochrome, recreated wordmarks) ---- */

interface LogoProps {
  className?: string;
}

export function NorseStarLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden>
        <path d="M11 0l2 7.5L20.5 6l-5.5 5.5 5.5 5.5L13 14.5 11 22l-2-7.5L1.5 17 7 11.5 1.5 6 9 7.5 11 0Z" />
      </svg>
      <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>Norse Star</span>
    </span>
  );
}

export function GlobalBankLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <path d="M11 1l9 5.2v9.6L11 21l-9-5.2V6.2L11 1Z" />
        <circle cx="11" cy="11" r="3.2" fill="currentColor" stroke="none" />
      </svg>
      <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>GlobalBank</span>
    </span>
  );
}

export function FourpointsLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden>
        <circle cx="6" cy="6" r="2.4" />
        <circle cx="16" cy="6" r="2.4" />
        <circle cx="6" cy="16" r="2.4" />
        <circle cx="16" cy="16" r="2.4" />
      </svg>
      <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.01em" }}>Fourpoints</span>
    </span>
  );
}

export function CodecraftLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden>
        <rect x="2" y="3" width="8" height="8" rx="2" />
        <rect x="7" y="11" width="8" height="8" rx="2" opacity="0.85" />
      </svg>
      <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>
        Codecraft<span style={{ opacity: 0.6 }}>_</span>
      </span>
    </span>
  );
}

export function ArrowMarkLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center" }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" aria-hidden>
        <rect width="26" height="26" rx="6" />
        <path d="M9 17l8-8M10 9h7v7" fill="none" stroke="#000" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function QMarkLogo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center" }}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
        <circle cx="14" cy="14" r="8" />
        <path d="M17 17l4 4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
