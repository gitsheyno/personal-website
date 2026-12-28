import { isValidElement } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { MermaidDiagram } from "./MermaidDiagram";

interface CodeElementProps {
  children?: ReactNode;
  className?: string;
}

export function MarkdownCodeBlock({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  if (
    isValidElement<CodeElementProps>(children) &&
    children.props.className?.split(/\s+/).includes("language-mermaid") &&
    typeof children.props.children === "string"
  ) {
    return <MermaidDiagram source={children.props.children} />;
  }

  return (
    <pre className="overflow-x-auto border border-site-navy/20 bg-zinc-50 p-4 text-sm text-site-navy" {...props}>
      {children}
    </pre>
  );
}
