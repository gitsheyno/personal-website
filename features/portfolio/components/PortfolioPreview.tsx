import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "../portfolio.data";
import { ProjectCard } from "./ProjectCard";

export function PortfolioPreview() {
  return (
    <section id="works" className="scroll-mt-24 bg-site-navy px-5 py-20 text-site-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-site-white/70">
              Selected artifacts
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
              Proof of work
            </h2>
          </div>
          <Link
            href="/artifacts"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 transition-colors hover:text-site-white/70"
          >
            All artifacts <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-7 text-site-white/75">
          A few projects from the full collection.
        </p>
        <div className="mt-10 border-t border-site-white/20">
          {portfolioData.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
