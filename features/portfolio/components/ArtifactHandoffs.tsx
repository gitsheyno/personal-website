import type { ArtifactHandoff } from "../portfolio.types";

interface ArtifactHandoffsProps {
  items: ArtifactHandoff[];
}

export function ArtifactHandoffs({ items }: ArtifactHandoffsProps) {
  return (
    <div className="mt-8 border-t border-site-navy/20 pt-8">
      <h3 className="text-xl font-bold tracking-[-0.03em] text-site-navy sm:text-2xl">
        Related system handoffs
      </h3>
      <dl className="mt-5 border-t border-site-navy/15">
        {items.map((item) => (
          <div key={item.system} className="grid gap-2 border-b border-site-navy/15 py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
            <dt className="font-bold text-site-navy">{item.system}</dt>
            <dd className="leading-7 text-zinc-800">{item.responsibility}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
