import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import type { HeroContent } from "../hero.types";

interface HeroViewProps {
  content: HeroContent;
}

export function HeroView({ content }: HeroViewProps) {
  return (
    <section id="hero" className="scroll-mt-20 bg-site-navy text-site-white">
      <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-6 md:px-8 md:pt-32">
        <div className="max-w-5xl">
          <p className="mb-7 max-w-3xl text-sm font-semibold leading-relaxed text-[#d6b678] sm:text-base">
            {content.name} · {content.currentRole} at{" "}
            <a
              href={content.currentCompanyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d6b678]/70 underline-offset-4 hover:text-site-white"
            >
              {content.currentCompany}
            </a>
          </p>

          <h1 className="max-w-[13ch] text-[clamp(3.5rem,8vw,7.25rem)] font-bold leading-[0.98] tracking-[-0.065em] text-site-white">
            {content.headline}
          </h1>

          <div className="mt-9 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-site-white/70">
              Open to roles
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-base font-medium text-site-white sm:text-lg">
              {content.roles.map((role, index) => (
                <li key={role} className="flex items-center gap-3">
                  {index > 0 && <span className="text-site-white/45" aria-hidden="true">·</span>}
                  {role}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-site-white/75 sm:text-base">
            <span>{content.location}</span>
            <span className="hidden text-site-white/45 sm:inline" aria-hidden="true">·</span>
            <span>{content.workModes}</span>
            <span className="hidden text-site-white/45 sm:inline" aria-hidden="true">·</span>
            <a
              href={content.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-site-white transition-colors hover:text-site-white/70"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={content.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-site-white transition-colors hover:text-site-white/70"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/artifacts"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-site-red px-6 text-sm font-bold text-site-white transition-colors hover:bg-site-white hover:text-site-navy"
            >
              See the work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </Link>
            <a
              href={content.socialLinks.email}
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-site-white/40 px-6 text-sm font-bold text-site-white transition-colors hover:border-site-white hover:bg-site-white/10"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Recruiter? Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
