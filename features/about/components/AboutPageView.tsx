import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { aboutContent } from "../about.data";

export function AboutPageView() {
  return (
    <>
      <section className="bg-site-navy px-5 pb-20 pt-28 text-site-white sm:px-6 md:px-8 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold text-[#d6b678]">
            {aboutContent.name} · {aboutContent.currentRole} at {aboutContent.currentCompany}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-[-0.055em] sm:text-6xl md:text-7xl">
            ABOUT ME.
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 text-lg font-medium leading-8 text-site-white sm:text-xl sm:leading-9">
            {aboutContent.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 text-sm font-medium text-site-white/80">
            {aboutContent.location} · {aboutContent.workModes}
          </p>
        </div>
      </section>

      <div className="bg-site-white px-5 py-20 text-zinc-950 sm:px-6 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl divide-y divide-site-navy/20 border-y border-site-navy/20">
          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">What I’m looking for</h2>
            <div>
              <p className="text-lg leading-8 text-zinc-800">
                I’m open to software engineering roles based in {aboutContent.location}, with on-site and remote work.
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {aboutContent.openRoles.map((role) => (
                  <li key={role} className="border-l-2 border-site-navy pl-4 font-semibold">
                    {role}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="mt-8 inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline underline-offset-4 hover:text-site-navy/70">
                Get in touch <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">Where I’ve worked</h2>
            <div className="divide-y divide-site-navy/15 border-t border-site-navy/15">
              {aboutContent.experience.map((experience) => (
                <article key={experience.id} className="py-7 first:pt-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-600">{experience.period}</p>
                  <h3 className="mt-2 text-xl font-bold">{experience.company}</h3>
                  <p className="mt-1 text-sm font-medium text-zinc-700">{experience.position} · {experience.location}</p>
                  <p className="mt-4 leading-7 text-zinc-800">{experience.summary}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">Education</h2>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-zinc-600">{aboutContent.education.period}</p>
              <h3 className="mt-2 text-xl font-bold">{aboutContent.education.degree}</h3>
              <p className="mt-1 text-sm font-medium text-zinc-700">
                {aboutContent.education.institution} · {aboutContent.education.location}
              </p>
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">Languages</h2>
            <div>
              <p className="text-lg leading-8 text-zinc-800">{aboutContent.languagesSummary}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {aboutContent.languages.map((language) => (
                  <li key={language.name} className="border-l-2 border-site-navy pl-4 text-zinc-800">
                    <strong className="font-bold text-site-navy">{language.name}</strong>
                    <span className="ml-2">{language.proficiency}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">Tools I’ve worked with</h2>
            <div>
              <p className="leading-7 text-zinc-800">Technologies from my professional work across frontend, backend, testing, and delivery.</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {aboutContent.technologies.map((technology) => (
                  <li key={technology} className="border border-site-navy/25 px-3 py-1.5 text-sm font-semibold text-site-navy">{technology}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">Open source</h2>
            <div>
              <p className="text-lg leading-8 text-zinc-800">{aboutContent.openSource}</p>
              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
                <Link href="/artifacts/knime" className="inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline underline-offset-4 hover:text-site-navy/70">
                  KNIME artifact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={aboutContent.socialLinks.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline underline-offset-4 hover:text-site-navy/70">
                  GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section className="grid gap-6 py-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16 md:py-16">
            <h2 className="text-3xl font-bold tracking-[-0.04em]">See the work</h2>
            <div>
              <p className="text-lg leading-8 text-zinc-800">Explore selected work in e-commerce, print services, logistics, and analytics.</p>
              <Link href="/artifacts" className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-site-navy underline underline-offset-4 hover:text-site-navy/70">
                View all artifacts <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
