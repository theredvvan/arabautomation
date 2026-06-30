import { testimonials } from "@/lib/content";
import { QuoteIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { Testimonial } from "@/types";

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="flex w-[440px] shrink-0 flex-col justify-between rounded-2xl bg-card p-10">
      <QuoteIcon className="h-7 w-9 text-white" />
      <p
        className="mt-8 font-serif text-[26px] font-normal leading-[1.2] text-white"
        style={{ letterSpacing: "-0.02em" }}
      >
        {t.quote}
      </p>
      <div className="mt-10">
        <div className="text-[18px] font-medium text-white">{t.name}</div>
        <div className="text-[15px] text-muted">{t.role}</div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="border-t border-white/10 py-20 md:py-28">
      <div className="container-vence">
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted">
          What Clients Say
        </p>
        <h2
          className="mt-3 text-[clamp(26px,3.4vw,32px)] font-normal leading-[1.2] text-white"
          style={{ letterSpacing: "-0.02em" }}
        >
          Testimonials
        </h2>
      </div>

      <Reveal className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div
          className="marquee-track gap-6"
          data-pause-hover="true"
          style={{ ["--marquee-duration" as string]: "48s" }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
