import { ArrowUpRight } from "lucide-react";
import { profile } from "@/config/profile";
import type { RecommendationsProps } from "../recommendations.types";

export function RecommendationsFull({ recommendations }: RecommendationsProps) {
  if (recommendations.length === 0) return null;

  return (
    <section id="recommendations" aria-labelledby="recommendations-title" className="scroll-mt-24 grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
      <div>
        <h2 id="recommendations-title" className="text-3xl font-bold tracking-[-0.04em]">What colleagues say</h2>
        <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-site-navy underline underline-offset-4 hover:text-site-navy/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-navy">
          LinkedIn profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="divide-y divide-site-navy/20 border-t border-site-navy/20">
        {recommendations.map((recommendation) => (
          <figure id={`recommendation-${recommendation.id}`} key={recommendation.id} className="scroll-mt-28 py-8 first:pt-8">
            <blockquote className="border-l-2 border-site-red pl-5 text-base leading-8 text-zinc-800 sm:text-lg">
              {recommendation.text.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>
              ))}
            </blockquote>
            <figcaption className="mt-6 pl-5">
              <p className="font-bold text-site-navy">{recommendation.name}</p>
              <p className="mt-1 text-sm text-zinc-700">{recommendation.role} · {recommendation.company}</p>
              <time dateTime={recommendation.date} className="mt-1 block text-sm text-zinc-600">{recommendation.dateLabel}</time>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
