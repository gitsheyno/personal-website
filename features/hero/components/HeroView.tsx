import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "../hero.types";

interface HeroViewProps {
  content: HeroContent;
  currentRoleIndex: number;
}

export function HeroView({ content, currentRoleIndex }: HeroViewProps) {
  return (
    <section id="hero" className="relative scroll-mt-20 bg-site-navy text-site-white">
      <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-5 pt-28 pb-16 sm:px-6 md:px-8 md:pt-32">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <div>
            <div className="mb-8 flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.18em] text-site-white uppercase">
              <span className="h-2 w-2 rounded-full bg-site-red" />
              Available for thoughtful product work
            </div>

            <p className="mb-3 text-sm font-medium tracking-[0.02em] text-site-white sm:text-base">
              {content.greeting}
            </p>
            <h1 className="max-w-4xl text-[clamp(3.25rem,8vw,6.25rem)] font-bold leading-[0.98] tracking-[-0.06em] text-site-white">
              {content.name}
            </h1>

            <div className="relative mt-6 min-h-10 overflow-hidden sm:min-h-12">
              <p className="text-[clamp(1.375rem,3vw,2.25rem)] font-medium leading-tight tracking-[-0.035em] text-site-white">
                {content.roles.map((role, index) => (
                  <span
                    key={role}
                    aria-hidden={index !== currentRoleIndex}
                    className={`absolute left-0 transition-all duration-500 motion-reduce:transition-none ${
                      index === currentRoleIndex
                        ? "translate-y-0 opacity-100"
                        : index < currentRoleIndex
                        ? "-translate-y-8 opacity-0"
                        : "translate-y-8 opacity-0"
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </p>
            </div>

            <p className="mt-8 max-w-[54ch] text-[1.0625rem] leading-[1.7] text-site-white sm:text-xl sm:leading-[1.65]">
              {content.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#experiences"
                className="group inline-flex min-h-12 items-center justify-center bg-site-red px-6 text-sm font-bold tracking-[0.01em] text-site-white transition-colors hover:bg-site-white hover:text-site-navy"
              >
                Explore my work
                <ArrowDownRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
              <div className="flex items-center gap-1">
                {content.socialLinks.github && (
                  <SocialButton
                    href={content.socialLinks.github}
                    label="View GitHub profile"
                  >
                    <Github className="h-4 w-4" />
                  </SocialButton>
                )}
                {content.socialLinks.linkedin && (
                  <SocialButton
                    href={content.socialLinks.linkedin}
                    label="View LinkedIn profile"
                  >
                    <Linkedin className="h-4 w-4" />
                  </SocialButton>
                )}
                {content.socialLinks.email && (
                  <SocialButton
                    href={content.socialLinks.email}
                    label="Send an email"
                  >
                    <Mail className="h-4 w-4" />
                  </SocialButton>
                )}
              </div>
            </div>
          </div>

          <aside className="border-l border-site-white/30 pl-6 lg:mb-2">
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-8">
              <div>
                <p className="mb-2 text-[0.7rem] font-bold tracking-[0.16em] text-site-white uppercase">
                  Experience
                </p>
                <p className="text-4xl font-bold leading-none tracking-[-0.05em] text-site-white">
                  {content.yearsExperience}+
                </p>
                <p className="mt-2 text-sm leading-6 text-site-white">
                  years shipping products
                </p>
              </div>
              <div>
                <p className="mb-2 text-[0.7rem] font-bold tracking-[0.16em] text-site-white uppercase">
                  Currently
                </p>
                <a
                  href={content.currentCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-semibold leading-6 text-site-white hover:underline"
                >
                  {content.currentCompany}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
              <div>
                <p className="mb-2 text-[0.7rem] font-bold tracking-[0.16em] text-site-white uppercase">
                  Based in
                </p>
                <p className="text-sm font-medium leading-6 text-site-white">Germany</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-12 w-12 rounded-none border border-site-white/30 text-site-white transition-colors hover:border-site-white/60 hover:bg-site-white/10 hover:text-site-white"
      asChild
    >
      <a
        href={href}
        aria-label={label}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    </Button>
  );
}
