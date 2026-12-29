"use client";

import { useEffect } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { FaXing } from "react-icons/fa";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { HeaderIdentity, NavigationItem } from "../header.types";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
  phoneDisplay: string;
  phoneHref: string;
  company: HeaderIdentity;
}

export function MobileNavigation({
  isOpen,
  onClose,
  items,
  phoneDisplay,
  phoneHref,
  company,
}: MobileNavigationProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-label="Close navigation menu"
        />
      )}

      <aside
        className={`mobile-navigation fixed top-14 right-0 z-30 h-[calc(100dvh-3.5rem)] w-full max-w-sm transform overflow-y-auto border-l border-site-navy/15 bg-site-white text-site-navy transition-all duration-300 motion-reduce:transition-none md:top-16 md:h-[calc(100dvh-4rem)] lg:hidden ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-full opacity-0"
        }`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="space-y-6 p-6">
          <nav className="space-y-3" aria-label="Mobile navigation">
            <p className="text-xs font-semibold tracking-[0.12em] text-site-navy/70 uppercase">
              Navigation
            </p>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="block border-b border-site-navy/15 py-3 text-lg font-medium text-site-navy transition-colors hover:text-site-red"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-site-navy/15 pt-6">
            <p className="mb-4 text-xs font-semibold tracking-[0.12em] text-site-navy/70 uppercase">
              Connect
            </p>
            <div className="space-y-3">
              <Button
                asChild
                variant="outline"
                className="w-full justify-start rounded-none border-site-navy/25 bg-transparent text-site-navy hover:border-site-navy/50 hover:bg-site-navy/5"
              >
                <a href={phoneHref} className="group">
                  <Phone className="mr-3 h-5 w-5 transition-transform group-hover:rotate-12" />
                  {phoneDisplay}
                </a>
              </Button>
              <div className="flex gap-3">
                {company.socialLinks.github && (
                  <SocialButton
                    href={company.socialLinks.github}
                    label="GitHub"
                  >
                    <Github className="h-5 w-5" />
                  </SocialButton>
                )}
                {company.socialLinks.linkedin && (
                  <SocialButton
                    href={company.socialLinks.linkedin}
                    label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </SocialButton>
                )}
                {company.socialLinks.xing && (
                  <SocialButton href={company.socialLinks.xing} label="XING">
                    <FaXing className="h-5 w-5" aria-hidden="true" />
                  </SocialButton>
                )}
                {company.socialLinks.email && (
                  <SocialButton href={company.socialLinks.email} label="Email">
                    <Mail className="h-5 w-5" />
                  </SocialButton>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-site-navy/15 pt-6">
            <p className="mb-4 text-xs font-semibold tracking-[0.12em] text-site-navy/70 uppercase">
              Company
            </p>
            <Button
              asChild
              className="w-full rounded-none bg-site-red text-site-white transition-colors hover:bg-site-navy hover:text-site-white"
            >
              <a
                href={company.currentCompanyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {company.currentCompany}
              </a>
            </Button>
          </div>
        </div>
      </aside>
    </>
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
      asChild
      variant="outline"
      size="icon"
      className="min-h-11 flex-1 rounded-none border-site-navy/25 bg-transparent text-site-navy hover:border-site-navy/50 hover:bg-site-navy/5 hover:text-site-navy"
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
