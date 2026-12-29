export type ProjectCategory =
  | "web-app"
  | "e-commerce"
  | "backend"
  | "package";

export interface ArtifactHandoff {
  system: string;
  responsibility: string;
}

export interface ArtifactCaseStudySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  diagram?: "plothaus-architecture" | "posterhaus-architecture" | "service-api-architecture" | "management-panel-architecture";
  handoffs?: ArtifactHandoff[];
}

export interface ArtifactCaseStudy {
  introduction: string;
  role: string;
  ownership?: {
    summary: string;
    bullets: string[];
    evidence?: string;
  };
  seoTitle: string;
  seoDescription: string;
  architectureSeoTitle?: string;
  architectureSeoDescription?: string;
  sections: ArtifactCaseStudySection[];
}

export interface PortfolioItem {
  id: string;
  featured?: boolean;
  img: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  socialImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  typeLabel?: string;
  relatedProjectIds?: string[];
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
  caseStudy?: ArtifactCaseStudy;
}
