import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "../portfolio.data";
import { ProjectCard } from "./ProjectCard";

export function PortfolioPreview() {
  return (
    <section id="works" className="scroll-mt-24 border-t border-site-navy/10 bg-site-white px-5 py-20 text-zinc-950 sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-600">
              Selected artifacts
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
              Proof of work
            </h2>
          </div>
          <Link
            href="/artifacts"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-site-navy underline underline-offset-4 transition-colors hover:text-site-navy/70"
          >
            All artifacts <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-700">
          A customer storefront, an operations app, and the backend that connects them.
        </p>
        <div className="mt-10 border-t border-site-navy/20">
          {portfolioData.filter((project) => project.featured).map((project) => (
            <ProjectCard key={project.id} project={project} theme="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
