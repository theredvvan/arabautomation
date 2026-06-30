import { cta, contactMethods } from "@/lib/content";
import { ArrowRightIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function CtaSection() {
  return (
    <section id="contact" className="container-vence py-28 md:py-40">
      <Reveal className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        <h2
          className="font-serif text-[clamp(32px,5vw,48px)] font-normal leading-[1.0] text-white"
          style={{ letterSpacing: "-0.04em" }}
        >
          {cta.heading}
        </h2>
        <p className="mt-6 max-w-[520px] text-[18px] leading-[1.4] text-muted">{cta.subtitle}</p>
        <a
          href={cta.buttonHref}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-[9px] bg-white px-[18px] py-3 text-[15px] font-medium text-black transition-transform hover:-translate-y-0.5"
        >
          {cta.button}
          <ArrowRightIcon className="h-4 w-4" />
        </a>

        <div className="mt-12 flex w-full flex-col gap-px overflow-hidden rounded-xl border border-white/10 sm:flex-row sm:gap-0">
          {contactMethods.map((m) => (
            <a
              key={m.label}
              href={m.href}
              target={m.href.startsWith("http") ? "_blank" : undefined}
              rel={m.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex flex-1 flex-col items-center gap-1 bg-card px-6 py-6 transition-colors hover:bg-surface sm:border-l sm:border-white/10 sm:first:border-l-0"
            >
              <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted">
                {m.label}
              </span>
              <span className="text-[15px] text-white">{m.value}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
