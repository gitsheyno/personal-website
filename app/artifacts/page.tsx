import type { Metadata } from "next";
import { SiteHeader } from "@/features/header";
import { PortfolioSection } from "@/features/portfolio";

export const metadata: Metadata = {
  title: "Artifacts | Shayan Heidary",
  description: "Selected web applications, online shops, and shared tools built by Shayan Heidary.",
  alternates: { canonical: "/artifacts" },
};

export default function ArtifactsPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-navy">
        <PortfolioSection />
      </main>
    </>
  );
}
