import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { profile } from "@/config/profile";
import type { RecommendationsProps } from "../recommendations.types";

export function RecommendationsPreview({ recommendations }: RecommendationsProps) {
  if (recommendations.length === 0) return null;

  return (
    <section aria-labelledby="recommendations-preview-title" className="border-t border-site-white/20 bg-site-navy px-5 py-20 text-site-white sm:px-6 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6b678]">Recommendations</p>
            <h2 id="recommendations-preview-title" className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">What colleagues say</h2>
          </div>
          <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-site-white underline underline-offset-4 transition-colors hover:text-site-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white">
            LinkedIn profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {recommendations.slice(0, 3).map((recommendation) => (
            <figure key={recommendation.id} className="flex h-full flex-col border border-site-white/25 bg-site-white/5 p-6 sm:p-7">
              <blockquote className="flex-1 text-lg font-medium leading-8 text-site-white">
                <p>“{recommendation.excerpt}”</p>
              </blockquote>
              <figcaption className="mt-8 border-t border-site-white/20 pt-5">
                <p className="font-bold text-site-white">{recommendation.name}</p>
                <p className="mt-1 text-sm leading-6 text-site-white/75">{recommendation.role} · {recommendation.company}</p>
                <time dateTime={recommendation.date} className="mt-1 block text-sm text-site-white/65">{recommendation.dateLabel}</time>
                <Link href={`/about#recommendation-${recommendation.id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#d6b678] underline underline-offset-4 transition-colors hover:text-site-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white">
                  Read full recommendation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/about#recommendations" className="inline-flex min-h-11 items-center gap-2 border border-site-white/40 px-5 text-sm font-bold text-site-white transition-colors hover:border-site-white hover:bg-site-white hover:text-site-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white">
            Show all {recommendations.length} recommendations <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 bg-site-red px-5 text-sm font-bold text-site-white transition-colors hover:bg-site-white hover:text-site-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white">
            Get in touch <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
