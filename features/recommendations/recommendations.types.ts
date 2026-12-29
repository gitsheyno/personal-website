export interface Recommendation {
  id: string;
  name: string;
  role: string;
  company: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  text: string;
}

export interface RecommendationsProps {
  recommendations: readonly Recommendation[];
}

export interface LinkedInRecommendationSnapshot {
  Status: string;
  "Creation Date": string;
  Company: string;
  "First Name": string;
  Text: string;
  "Job Title": string;
  "Last Name": string;
}

export interface LinkedInRecommendationElement {
  snapshotData: LinkedInRecommendationSnapshot[];
  snapshotDomain: "RECOMMENDATIONS";
}

export interface LinkedInRecommendationsResponse {
  paging: {
    start: number;
    count: number;
    links: unknown[];
    total: number;
  };
  elements: LinkedInRecommendationElement[];
}
