import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PortfolioItem } from "../portfolio.types";

interface ProjectCardProps {
  project: PortfolioItem;
  theme?: "dark" | "light";
  showImage?: boolean;
  number?: string;
}

export function ProjectCard({ project, theme = "dark", showImage = true, number }: ProjectCardProps) {
  const light = theme === "light";

  return (
    <article className={cn("grid gap-6 border-b py-8", showImage && "md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-10", light ? "border-site-navy/20" : "border-site-white/20")}>
      <div>
        {number && (
          <p className="mb-3 text-sm font-bold tabular-nums text-site-red" aria-hidden="true">{number}</p>
        )}
        <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", light ? "text-zinc-600" : "text-site-white/60")}>
          {project.typeLabel ?? project.category.replace("-", " ")}
        </p>
        <h2 className={cn("mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl", light ? "text-site-navy" : "text-site-white")}>
          <Link
            href={`/artifacts/${project.id}`}
            className={cn("transition-colors", light ? "hover:text-site-navy/70" : "hover:text-site-white/70")}
          >
            {project.description.name}
          </Link>
        </h2>
        <p className={cn("mt-3 max-w-2xl text-base leading-7", light ? "text-zinc-700" : "text-site-white/75")}>
          {project.description.title}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className={cn("border px-2.5 py-1 text-xs", light ? "border-site-navy/25 text-zinc-700" : "border-site-white/25 text-site-white/75")}
            >
              {technology}
            </li>
          ))}
        </ul>
        <Link
          href={`/artifacts/${project.id}`}
          className={cn("mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-bold underline underline-offset-4 transition-colors", light ? "text-site-navy hover:text-site-navy/70" : "text-site-white decoration-site-red hover:text-site-white/70")}
        >
          View artifact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">: {project.description.name}</span>
        </Link>
      </div>
      {showImage && (
        <Link
          href={`/artifacts/${project.id}`}
          aria-label={`View ${project.description.name} artifact`}
          className={cn("relative block aspect-[16/10] overflow-hidden border bg-site-navy", light ? "border-site-navy/20" : "border-site-white/20")}
        >
          <Image
            src={project.img}
            alt={project.imageAlt ?? `${project.description.name} project preview`}
            fill
            sizes="(max-width: 768px) calc(100vw - 2.5rem), 240px"
            quality={80}
            className={cn(project.imageFit === "contain" ? "object-contain" : "object-cover", "transition-transform duration-300 hover:scale-[1.025] motion-reduce:transition-none")}
          />
        </Link>
      )}
    </article>
  );
}
