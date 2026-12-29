import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ManagementPanelArchitectureDiagram,
  PlothausArchitectureDiagram,
  PosterhausArchitectureDiagram,
  ServiceApiArchitectureDiagram,
  portfolioData,
} from "@/features/portfolio";

interface ArchitecturePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return portfolioData
    .filter((project) => project.caseStudy?.sections.some((section) => section.diagram))
    .map((project) => ({ id: project.id }));
}

export default async function ArchitecturePage({ params }: ArchitecturePageProps) {
  const { id } = await params;
  const project = portfolioData.find((item) => item.id === id);
  const architecture = project?.caseStudy?.sections.find((section) => section.diagram);

  if (!project || !architecture?.diagram) notFound();

  return (
    <>
      <header className="bg-site-navy px-5 pb-14 pt-20 text-site-white sm:px-6 md:px-8 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <Link
            href={`/artifacts/${project.id}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-site-white hover:text-site-white/75"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to {project.description.name}
          </Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#d6b678]">Architecture</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-[-0.055em] sm:text-6xl">
            {project.description.name} architecture
          </h1>
        </div>
      </header>
      <article className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:px-6 md:px-8 md:pb-28">
        {architecture.diagram === "service-api-architecture" ? (
          <ServiceApiArchitectureDiagram />
        ) : architecture.diagram === "plothaus-architecture" ? (
          <PlothausArchitectureDiagram />
        ) : architecture.diagram === "posterhaus-architecture" ? (
          <PosterhausArchitectureDiagram />
        ) : (
          <ManagementPanelArchitectureDiagram />
        )}
      </article>
    </>
  );
}
