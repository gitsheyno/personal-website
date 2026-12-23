import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "../portfolio.types";

interface ProjectCardProps {
  project: PortfolioItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="grid gap-6 border-b border-site-white/20 py-8 md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-site-white/60">
          {project.category.replace("-", " ")}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-site-white sm:text-3xl">
          <Link
            href={`/artifacts/${project.id}`}
            className="transition-colors hover:text-site-white/70"
          >
            {project.description.name}
          </Link>
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-site-white/75">
          {project.description.title}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="border border-site-white/25 px-2.5 py-1 text-xs text-site-white/75"
            >
              {technology}
            </li>
          ))}
        </ul>
        <Link
          href={`/artifacts/${project.id}`}
          className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 transition-colors hover:text-site-white/70"
        >
          View artifact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">: {project.description.name}</span>
        </Link>
      </div>
      <Link
        href={`/artifacts/${project.id}`}
        aria-label={`View ${project.description.name} artifact`}
        className="relative block aspect-[16/10] overflow-hidden border border-site-white/20 bg-site-navy"
      >
        <Image
          src={project.img}
          alt={project.imageAlt ?? `${project.description.name} project preview`}
          fill
          sizes="(max-width: 768px) calc(100vw - 2.5rem), 240px"
          quality={80}
          className="object-cover transition-transform duration-300 hover:scale-[1.025] motion-reduce:transition-none"
        />
      </Link>
    </article>
  );
}
