export type ProjectCategory =
  | "web-app"
  | "e-commerce"
  | "package";

export interface PortfolioItem {
  id: string;
  img: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  description: {
    name: string;
    title: string;
  };
  technologies: string[];
  links: {
    demo?: string;
    source?: string;
  };
  category: ProjectCategory;
}
