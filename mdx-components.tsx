import type { MDXComponents } from "mdx/types";
import { MarkdownCodeBlock } from "@/components/ui/MarkdownCodeBlock";

export function useMDXComponents(): MDXComponents {
  return { pre: MarkdownCodeBlock };
}
