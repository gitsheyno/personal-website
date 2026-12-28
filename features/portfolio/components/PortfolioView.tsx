import { ProjectCard } from "./ProjectCard";
import type { PortfolioItem } from "../portfolio.types";

interface PortfolioViewProps {
  projects: PortfolioItem[];
}

export function PortfolioView({ projects }: PortfolioViewProps) {
  return (
    <>
      <section className="bg-site-navy px-5 pb-16 pt-20 text-site-white sm:px-6 md:px-8 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6b678]">
            Proof of work
          </p>
          <h1 className="mt-4 text-5xl font-bold tracking-[-0.055em] sm:text-6xl">
            Artifacts
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-site-white">
            Projects I have built across web applications, online shops, backend services, and shared tools.
            Each entry shows the work, the stack, and the links available to view it.
          </p>
        </div>
      </section>
      <section className="bg-site-white px-5 pb-20 pt-10 text-zinc-950 sm:px-6 md:px-8 md:pb-28 md:pt-14" aria-label="Artifacts list">
        <div className="mx-auto max-w-6xl border-t border-site-navy/20">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} theme="light" showImage={false} number={String(index + 1).padStart(2, "0")} />
          ))}
        </div>
      </section>
    </>
  );
}
