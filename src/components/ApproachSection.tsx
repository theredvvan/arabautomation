import Image from "next/image";
import { approach } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function ApproachSection() {
  return (
    <section id="about" className="container-vence py-24 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        {/* Left: copy */}
        <Reveal className="flex flex-col">
          <h2
            className="whitespace-pre-line font-serif text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.05] text-white"
            style={{ letterSpacing: "-0.03em" }}
          >
            {approach.heading}
          </h2>

          <div className="mt-8 flex max-w-[560px] flex-col gap-5 text-[16px] leading-[1.5] text-white/90">
            {approach.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3">
            <Image
              src={approach.author.avatar}
              alt={approach.author.name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="leading-tight">
              <div className="text-[18px] font-medium text-white">{approach.author.name}</div>
              <div className="text-[16px] text-muted">{approach.author.role}</div>
            </div>
          </div>
        </Reveal>

        {/* Right: portrait */}
        <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-auto md:min-h-[505px]">
          <Image
            src={approach.image}
            alt="Mohamed Aarab at work"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
