export type ProjectCategory =
  | "web-app"
  | "e-commerce"
  | "backend"
  | "package";

export interface ArtifactHandoff {
  system: string;
  responsibility: string;
}

export interface ArtifactComponentShowcase {
  browseUrl: string;
  groups: {
    id: string;
    title: string;
    items: {
      name: string;
      href: string;
      description: string;
    }[];
  }[];
}

export interface ArtifactCaseStudySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  diagram?: "plothaus-architecture" | "posterhaus-architecture" | "service-api-architecture" | "management-panel-architecture";
  handoffs?: ArtifactHandoff[];
  componentShowcase?: ArtifactComponentShowcase;
}

export interface ArtifactCaseStudy {
  introduction: string;
  statusNote?: string;
  role: string;
  ownership?: {
    summary?: string;
    bullets: string[];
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
  imageAlt: string;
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
    demoLabel?: string;
    source?: string;
  };
  category: ProjectCategory;
  caseStudy?: ArtifactCaseStudy;
}
