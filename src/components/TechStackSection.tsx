import { techStack } from "@/lib/content";

export function TechStackSection() {
  return (
    <section className="border-t border-white/10 py-16">
      <p className="container-vence text-center text-[13px] font-medium uppercase tracking-[0.18em] text-muted">
        My Tech Stack
      </p>

      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track items-center" style={{ ["--marquee-duration" as string]: "32s" }}>
          {[...techStack, ...techStack].map((tool, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center px-10 text-[22px] font-medium tracking-tight text-white/55 transition-colors hover:text-white"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
