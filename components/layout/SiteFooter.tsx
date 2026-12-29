import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { FaXing } from "react-icons/fa";
import { profile } from "@/config/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-site-white/20 bg-site-navy px-5 py-8 text-site-white sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-site-white/70">{profile.currentRole}</p>
        </div>
        <nav aria-label="Social links" className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={profile.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-site-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={profile.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-site-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={profile.socialLinks.xing}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-site-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-white"
          >
            <FaXing className="h-4 w-4" aria-hidden="true" /> XING
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
