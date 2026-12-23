import { ProjectCard } from "./ProjectCard";
import type { PortfolioItem } from "../portfolio.types";

interface PortfolioViewProps {
  projects: PortfolioItem[];
}

export function PortfolioView({ projects }: PortfolioViewProps) {
  return (
    <section className="px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-site-red">
          Proof of work
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-[-0.055em] text-site-white sm:text-6xl">
          Artifacts
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-site-white/75">
          Projects I have built across web applications, online shops, and shared tools.
          Each entry shows the work, the stack, and the links available to view it.
        </p>

        <div className="mt-14 border-t border-site-white/20">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
