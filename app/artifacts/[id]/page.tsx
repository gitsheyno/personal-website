import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/StructuredData";
import { SiteHeader } from "@/features/header";
import { ArtifactComponentShowcase, ArtifactHandoffs, portfolioData } from "@/features/portfolio";

interface ArtifactPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return portfolioData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ArtifactPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);

  if (!project) {
    return {};
  }

  const title = project.caseStudy
    ? `${project.caseStudy.seoTitle} | ${siteConfig.name}`
    : `${project.description.name} | ${siteConfig.name}`;
  const description = project.caseStudy?.seoDescription
    ?? `Explore ${project.description.name}, ${project.description.title.toLowerCase()}, in ${siteConfig.name}'s software engineering portfolio.`;
  const url = `/artifacts/${project.id}`;
  const image = project.socialImage ?? siteConfig.socialImage;

  return {
    title,
    description,
    alternates: { canonical: `/artifacts/${project.id}` },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: `${siteConfig.name} Portfolio`,
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: project.socialImage ? "summary_large_image" : "summary",
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function ArtifactPage({ params }: ArtifactPageProps) {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-white">
        <article>
          <header className="bg-site-navy px-5 pb-16 pt-20 text-site-white sm:px-6 md:px-8 md:pb-20 md:pt-24">
            <div className="mx-auto max-w-6xl">
              <Link
                href="/artifacts"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-site-white transition-colors hover:text-site-white/75"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All artifacts
              </Link>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#d6b678]">
                {project.typeLabel ?? project.category.replace("-", " ")}
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-[-0.055em] sm:text-6xl">
                {project.description.name}
              </h1>
              <p className="mt-5 max-w-3xl text-xl font-medium leading-8 text-site-white">
                {project.description.title}
              </p>
              {project.caseStudy && (
                <>
                  <p className="mt-7 max-w-3xl text-base leading-8 text-site-white/90 sm:text-lg">
                    {project.caseStudy.introduction}
                  </p>
                  {project.caseStudy.statusNote && (
                    <p className="mt-4 max-w-3xl text-base leading-7 text-[#d6b678]">
                      <strong>{project.caseStudy.statusNote}</strong>
                    </p>
                  )}
                  <div className="mt-9 grid gap-6 border-t border-site-white/30 pt-7 md:grid-cols-2 md:gap-12">
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d6b678]">Role</h2>
                      <p className="mt-2 leading-7 text-site-white">{project.caseStudy.role}</p>
                    </div>
                    {project.caseStudy.ownership && (
                      <div className="md:col-span-2">
                        <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d6b678]">My ownership</h2>
                        {project.caseStudy.ownership.summary && (
                          <p className="mt-3 max-w-4xl leading-7 text-site-white">{project.caseStudy.ownership.summary}</p>
                        )}
                        <ul className="mt-5 grid gap-x-10 gap-y-3 pl-5 text-sm leading-6 text-site-white/90 marker:text-[#d6b678] sm:grid-cols-2 sm:text-base">
                          {project.caseStudy.ownership.bullets.map((bullet) => (
                            <li key={bullet} className="list-disc pl-1">{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d6b678]">Stack</h2>
                      <p className="mt-2 leading-7 text-site-white">{project.technologies.join(", ")}</p>
                    </div>
                  </div>
                </>
              )}
              {(project.links.demo || (project.caseStudy && project.links.source)) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 bg-site-red px-5 text-sm font-bold text-site-white transition-colors hover:bg-site-white hover:text-site-navy"
                    >
                      {project.links.demoLabel ?? (project.caseStudy ? "View the live product" : "Live project")}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.caseStudy && project.links.source && (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 border border-site-white/40 px-5 text-sm font-bold text-site-white transition-colors hover:border-site-white hover:bg-site-white hover:text-site-navy"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" /> Source code
                    </a>
                  )}
                </div>
              )}
              {project.relatedProjectIds && (
                <nav aria-label="Related artifacts" className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-site-white/75">Related artifacts:</span>
                  {project.relatedProjectIds.map((relatedId) => {
                    const relatedProject = portfolioData.find((item) => item.id === relatedId);
                    if (!relatedProject) return null;

                    return (
                      <Link
                        key={relatedId}
                        href={`/artifacts/${relatedId}`}
                        className="inline-flex min-h-11 items-center gap-1 border border-site-white/40 px-3 text-sm font-bold text-site-white transition-colors hover:border-site-white hover:bg-site-white hover:text-site-navy"
                      >
                        {relatedProject.description.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>
          </header>

          <div
            hidden={Boolean(project.caseStudy && project.caseStudy.sections.length === 0)}
            className="bg-site-white px-5 py-14 text-zinc-950 sm:px-6 md:px-8 md:py-20"
          >
            <div className="mx-auto max-w-6xl">
              {project.caseStudy ? (
                <div className="border-t border-site-navy/20">
                  {project.caseStudy.sections.map((section, index) => (
                    <section key={section.id} className="grid gap-5 border-b border-site-navy/20 py-10 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-12 md:py-14">
                      <div className="flex items-start gap-5">
                        <span className="pt-1 text-sm font-bold tabular-nums text-site-red" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-2xl font-bold tracking-[-0.04em] text-site-navy sm:text-3xl">{section.title}</h2>
                      </div>
                      <div className="max-w-3xl space-y-5 text-base leading-8 text-zinc-800 sm:text-lg">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {section.bullets && (
                          <ul className="list-disc space-y-2 pl-6 marker:text-site-red">
                            {section.bullets.map((bullet) => (
                              <li key={bullet} className="pl-1">{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {section.diagram && (
                        <Link
                          href={`/artifacts/${project.id}/architecture`}
                          className="inline-flex min-h-11 w-fit items-center gap-2 border border-site-navy px-5 text-sm font-bold text-site-navy transition-colors hover:bg-site-navy hover:text-site-white md:col-start-2"
                        >
                          View diagram <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                      {section.handoffs && (
                        <div className="md:col-span-2">
                          <ArtifactHandoffs items={section.handoffs} />
                        </div>
                      )}
                      {section.componentShowcase && (
                        <div className="md:col-span-2">
                          <ArtifactComponentShowcase showcase={section.componentShowcase} />
                        </div>
                      )}
                    </section>
                  ))}
                </div>
              ) : (
                <div className="grid gap-12 border-t border-site-navy/20 pt-10 md:grid-cols-[minmax(0,1fr)_18rem]">
                  <div>
                    <h2 className="text-2xl font-bold tracking-[-0.03em] text-site-navy">Links</h2>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {project.links.source && (
                        <a
                          href={project.links.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline decoration-site-red underline-offset-4 hover:text-site-navy/70"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" /> Source code
                        </a>
                      )}
                      {!project.links.demo && !project.links.source && (
                        <p className="leading-7 text-zinc-700">
                          This is private work; a public demo and source repository are unavailable.
                        </p>
                      )}
                      {project.links.demo && !project.links.source && (
                        <p className="leading-7 text-zinc-700">The live project is linked above.</p>
                      )}
                    </div>
                  </div>
                  <aside>
                    <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-600">Technologies</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <li key={technology} className="border border-site-navy/25 px-2.5 py-1 text-sm font-medium text-site-navy">
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>
              )}
            </div>
          </div>
        </article>
      </main>
      {project.caseStudy && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${siteConfig.url}/artifacts/${project.id}#article`,
          headline: project.caseStudy.seoTitle,
          description: project.caseStudy.seoDescription,
          url: `${siteConfig.url}/artifacts/${project.id}`,
          mainEntityOfPage: `${siteConfig.url}/artifacts/${project.id}`,
          image: `${siteConfig.url}${project.img}`,
          author: { "@id": `${siteConfig.url}/#person` },
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          inLanguage: "en",
        }} />
      )}
    </>
  );
}
