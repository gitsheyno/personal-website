"use client";

import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Mounted } from "mermaid";

interface MermaidDiagramProps {
  source: string;
}

const minZoom = 0.25;
const maxZoom = 2;

export function MermaidDiagram({ source }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);
  const [diagramWidth, setDiagramWidth] = useState<number>();
  const [zoom, setZoom] = useState(1);

  const fitWidth = () => {
    if (!diagramWidth || !viewportRef.current) return;
    const availableWidth = viewportRef.current.clientWidth - 48;
    setZoom(Math.max(minZoom, Math.min(1, availableWidth / diagramWidth)));
  };

  useEffect(() => {
    let cancelled = false;
    let mounted: Mounted | undefined;

    void import("mermaid")
      .then(({ default: mermaid }) => {
        if (cancelled || !containerRef.current) return;

        mounted = mermaid.mount(containerRef.current, source, {
          config: {
            securityLevel: "strict",
            theme: "base",
            flowchart: {
              padding: 20,
              wrappingWidth: 140,
              minNodeWidth: 170,
            },
            themeVariables: {
              primaryColor: "#edf2fb",
              primaryTextColor: "#0b1b38",
              primaryBorderColor: "#0b1b38",
              lineColor: "#6b7f9f",
              secondaryColor: "#ffffff",
              secondaryTextColor: "#0b1b38",
              fontFamily: "Arial, sans-serif",
            },
          },
        });

        return mounted.ready
          .then(() => {
            if (cancelled) return;
            const width = containerRef.current?.querySelector("svg")?.viewBox.baseVal.width;
            if (width && viewportRef.current) {
              setDiagramWidth(width);
              setZoom(Math.max(minZoom, Math.min(1, (viewportRef.current.clientWidth - 48) / width)));
            }
          })
          .catch(() => {
            if (!cancelled) setHasError(true);
          });
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      });

    return () => {
      cancelled = true;
      mounted?.destroy();
    };
  }, [source]);

  return (
    <figure className="my-8 border border-site-navy/20 bg-site-white">
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-site-navy/20 bg-site-white px-4 py-3 md:top-16">
        <p className="text-sm font-bold text-site-navy">Explore the diagram</p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((current) => Math.max(minZoom, current - 0.25))}
            disabled={zoom <= minZoom || !diagramWidth}
            aria-label="Zoom out diagram"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-site-navy/25 text-site-navy hover:bg-site-navy/5 focus-visible:outline-site-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-5 w-5" aria-hidden="true" />
          </button>
          <output className="min-w-14 text-center text-sm font-bold tabular-nums text-site-navy" aria-live="polite">
            {Math.round(zoom * 100)}%
          </output>
          <button
            type="button"
            onClick={() => setZoom((current) => Math.min(maxZoom, current + 0.25))}
            disabled={zoom >= maxZoom || !diagramWidth}
            aria-label="Zoom in diagram"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-site-navy/25 text-site-navy hover:bg-site-navy/5 focus-visible:outline-site-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={fitWidth}
            disabled={!diagramWidth}
            className="inline-flex min-h-11 items-center gap-2 border border-site-navy/25 px-3 text-sm font-bold text-site-navy hover:bg-site-navy/5 focus-visible:outline-site-navy disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" /> Fit width
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        role="region"
        aria-label="Architecture diagram, scroll to explore"
        tabIndex={0}
        className="max-h-[72svh] overflow-auto p-4 focus-visible:outline-site-navy sm:p-6"
      >
        <div
          ref={containerRef}
          className="mx-auto text-site-navy"
          style={{ width: diagramWidth, zoom }}
        />
      </div>
      {hasError && (
        <figcaption className="border-t border-site-navy/20 p-4 text-sm text-site-navy">
          The diagram could not be rendered. Its source is shown below.
          <pre className="mt-3 overflow-x-auto border border-site-navy/20 bg-zinc-50 p-4 text-xs">{source}</pre>
        </figcaption>
      )}
      {!hasError && (
        <figcaption className="border-t border-site-navy/20 px-4 py-3 text-xs text-zinc-700">
          Zoom to read the details, then scroll within the diagram to explore the full flow.
        </figcaption>
      )}
    </figure>
  );
}
