import { ArrowUpRight } from "lucide-react";
import type { ArtifactComponentShowcase as ArtifactComponentShowcaseData } from "../portfolio.types";

interface ArtifactComponentShowcaseProps {
  showcase: ArtifactComponentShowcaseData;
}

export function ArtifactComponentShowcase({ showcase }: ArtifactComponentShowcaseProps) {
  return (
    <div className="mt-4 border-t border-site-navy/20 pt-8">
      <a
        href={showcase.browseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline decoration-site-red underline-offset-4 transition-colors hover:text-site-navy/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-navy"
      >
        Explore the live component library <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {showcase.groups.map((group) => (
          <div key={group.id}>
            <h3 className="text-xl font-bold tracking-[-0.03em] text-site-navy">{group.title}</h3>
            <ul className="mt-4 border-t border-site-navy/15">
              {group.items.map((item) => (
                <li key={item.name} className="grid gap-1 border-b border-site-navy/15 py-4 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-4">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 max-w-full items-center gap-1 font-bold text-site-navy underline decoration-site-red underline-offset-4 transition-colors hover:text-site-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-navy"
                  >
                    <span className="min-w-0 break-words">{item.name}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="text-sm leading-6 text-zinc-700">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
