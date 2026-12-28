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
  diagram?: "plothaus-architecture" | "posterhaus-architecture" | "service-api-architecture";
  handoffs?: ArtifactHandoff[];
}

export interface ArtifactCaseStudy {
  introduction: string;
  role: string;
  sections: ArtifactCaseStudySection[];
}

export interface PortfolioItem {
  id: string;
  img: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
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
