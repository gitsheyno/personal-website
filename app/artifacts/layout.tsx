import { SiteHeader } from "@/features/header";

export default function ArtifactsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-svh bg-site-white">{children}</main>
    </>
  );
}
