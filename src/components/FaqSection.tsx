"use client";

import { useState } from "react";
import Image from "next/image";
import { faqItems } from "@/lib/content";
import { ChevronDownIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-white/10">
      <div className="container-vence py-20 md:py-28">
        <h2
          className="text-[clamp(26px,3.4vw,32px)] font-normal leading-[1.2] text-white"
          style={{ letterSpacing: "-0.02em" }}
        >
          FAQ
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="relative aspect-[2/1] w-full overflow-hidden rounded-xl md:aspect-[672/340]">
            <Image
              src="/images/faq.jpg"
              alt="Automation workspace"
              fill
              sizes="(max-width: 810px) 100vw, 672px"
              className="object-cover"
            />
          </Reveal>

          <div className="flex flex-col">
            {faqItems.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.question} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-lg bg-surface/40 px-5 py-5 text-left transition-colors hover:bg-surface/70"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[18px] font-medium text-white">{item.question}</span>
                    <ChevronDownIcon
                      className={cn(
                        "h-5 w-5 shrink-0 text-white transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid overflow-hidden transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0">
                      <p className="px-5 pb-5 pt-1 text-[16px] leading-[1.5] text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
