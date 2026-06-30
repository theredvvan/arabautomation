import Image from "next/image";
import { workProjects } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";
import type { WorkProject } from "@/types";

function WorkCard({ project }: { project: WorkProject }) {
  return (
    <Reveal className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 810px) 100vw, 672px"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-[9px] bg-surface px-[9px] py-[5px] text-[14px] text-white">
          {project.year}
        </span>
        <span className="rounded-[9px] bg-surface px-[9px] py-[5px] text-[14px] text-white">
          {project.category}
        </span>
      </div>

      <h3 className="mt-3 text-[20px] font-medium leading-[1.2] text-white">{project.title}</h3>
      <p className="mt-1 text-[16px] leading-[1.4] text-muted">{project.description}</p>

      <p className="mt-4 text-[15px] font-medium leading-[1.3] text-white">
        <span className="text-muted">Result — </span>
        {project.result}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-white/15 px-[10px] py-[4px] text-[13px] text-white/80"
          >
            {tool}
          </span>
        ))}
      </div>

      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-white/80 transition-colors hover:text-white"
        >
          {project.link.label}
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>
      )}
    </Reveal>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="container-vence py-20 md:py-28">
      <Reveal>
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-muted">
          Selected Work
        </p>
        <h2
          className="mt-3 text-[clamp(26px,3.4vw,32px)] font-normal leading-[1.2] text-white"
          style={{ letterSpacing: "-0.02em" }}
        >
          Automations shipped for real estate teams
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {workProjects.map((p) => (
          <WorkCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
