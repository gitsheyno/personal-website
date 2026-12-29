import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { FaXing } from "react-icons/fa";
import { contactIntro } from "../contact.data";

export function ContactIntro() {
  return (
    <section className="bg-site-navy px-5 pb-16 pt-28 text-site-white sm:px-6 md:px-8 md:pb-20 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-[#d6b678]">
          {contactIntro.name} · {contactIntro.currentRole}
        </p>
        <h1 className="mt-5 text-5xl font-bold tracking-[-0.055em] sm:text-6xl">
          LET&apos;S TALK.
        </h1>
        <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-site-white">
          Based in {contactIntro.location}. Available for {contactIntro.workModes.toLowerCase()} opportunities.
        </p>
        <p className="mt-2 max-w-3xl text-base leading-7 text-site-white/80">
          Open to: {contactIntro.roles.join(", ")}.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="border border-site-white/25 p-6">
            <Linkedin className="h-5 w-5" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold">LinkedIn</h2>
            <p className="mt-3 text-sm leading-6 text-site-white/75">
              {contactIntro.linkedinDescription}
            </p>
            <a
              href={contactIntro.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 hover:text-site-white/70"
            >
              Message me <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="border border-site-white/25 p-6">
            <Github className="h-5 w-5" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold">GitHub</h2>
            <p className="mt-3 text-sm leading-6 text-site-white/75">
              {contactIntro.githubDescription}
            </p>
            <a
              href={contactIntro.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 hover:text-site-white/70"
            >
              View GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="border border-site-white/25 p-6">
            <FaXing className="h-5 w-5" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold">XING</h2>
            <p className="mt-3 text-sm leading-6 text-site-white/75">
              {contactIntro.xingDescription}
            </p>
            <a
              href={contactIntro.socialLinks.xing}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 hover:text-site-white/70"
            >
              View XING <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
          <article className="border border-site-white/25 p-6">
            <Mail className="h-5 w-5" aria-hidden="true" />
            <h2 className="mt-5 text-xl font-semibold">Recruiters</h2>
            <p className="mt-3 text-sm leading-6 text-site-white/75">
              {contactIntro.recruiterDescription}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
              <a
                href={contactIntro.socialLinks.email}
                className="inline-flex min-h-11 items-center text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 hover:text-site-white/70"
              >
                Email directly
              </a>
              <Link
                href="#contacts"
                className="inline-flex min-h-11 items-center text-sm font-bold text-site-white underline decoration-site-red underline-offset-4 hover:text-site-white/70"
              >
                Use the form
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
