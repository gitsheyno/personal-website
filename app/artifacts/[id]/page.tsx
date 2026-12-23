import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/features/header";
import { portfolioData } from "@/features/portfolio";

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

  const title = `${project.description.name} | Artifacts | ${siteConfig.name}`;
  const description = project.description.title;
  const url = `/artifacts/${project.id}`;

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
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [siteConfig.socialImage.url],
    },
  };
}

export default async function ArtifactPage({ params }: ArtifactPageProps) {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const imageAlt = project.imageAlt ?? `${project.description.name} project preview`;

  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-navy px-5 pb-20 pt-32 text-site-white sm:px-6 md:px-8 md:pb-28 md:pt-40">
        <article className="mx-auto max-w-6xl">
          <Link
            href="/artifacts"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-site-white/75 transition-colors hover:text-site-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All artifacts
          </Link>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-site-red">
            {project.category.replace("-", " ")}
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-[-0.055em] sm:text-6xl">
            {project.description.name}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-site-white/75">
            {project.description.title}
          </p>

          <div className="relative mt-12 flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-site-white/20 bg-site-navy sm:aspect-[16/8]">
            {project.imageFit === "contain" ? (
              <Image
                src={project.img}
                alt={imageAlt}
                width={200}
                height={200}
                priority
                quality={80}
                className="h-[200px] w-[200px] object-contain"
              />
            ) : (
              <Image
                src={project.img}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1152px) calc(100vw - 3rem), 1152px"
                quality={80}
                className="object-cover"
              />
            )}
          </div>

          <div className="mt-12 grid gap-10 border-t border-site-white/20 pt-10 md:grid-cols-[minmax(0,1fr)_18rem]">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">About this work</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-site-white/75">
                {project.description.title}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 bg-site-red px-5 text-sm font-bold text-site-white transition-colors hover:bg-site-white hover:text-site-navy"
                  >
                    Live project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.links.source && (
                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-site-white/40 px-5 text-sm font-bold text-site-white transition-colors hover:border-site-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" /> Source code
                  </a>
                )}
              </div>
              {!project.links.demo && !project.links.source && (
                <p className="mt-6 text-sm text-site-white/60">
                  This is private work; a public demo and source repository are unavailable.
                </p>
              )}
            </div>
            <aside>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-site-white/60">
                Technologies
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology} className="border border-site-white/25 px-2.5 py-1 text-sm text-site-white/80">
                    {technology}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>
      </main>
    </>
  );
}
