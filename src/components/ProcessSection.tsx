import Image from "next/image";
import { processSteps } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section id="process" className="border-t border-white/10">
      <div className="container-vence py-20 md:py-28">
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted">Process</p>
        <h2
          className="mt-3 text-[clamp(26px,3.4vw,32px)] font-normal leading-[1.2] text-white"
          style={{ letterSpacing: "-0.02em" }}
        >
          How I work
        </h2>

        <div className="mt-12 flex flex-col">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.number}
              className={`grid grid-cols-1 items-center gap-8 py-10 md:grid-cols-2 md:gap-16 ${
                i > 0 ? "border-t border-white/10" : ""
              }`}
            >
              <div className="relative aspect-[656/300] w-full overflow-hidden rounded-xl">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 810px) 100vw, 656px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-[34px] font-normal leading-none text-muted">
                    {step.number}
                  </span>
                  <span className="h-7 w-px bg-white/20" aria-hidden />
                  <h3 className="text-[22px] font-medium text-white">{step.title}</h3>
                </div>

                <p className="mt-5 max-w-[520px] text-[16px] leading-[1.5] text-muted">
                  {step.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[9px] bg-surface px-[9px] py-[5px] text-[14px] text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
