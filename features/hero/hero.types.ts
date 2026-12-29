export interface SocialLinks {
  github: string;
  linkedin: string;
  xing: string;
  email: string;
}

export interface HeroContent {
  name: string;
  headline: string;
  summary: string;
  portrait: string;
  portraitAlt: string;
  currentRole: string;
  currentCompany: string;
  currentCompanyUrl: string;
  roles: readonly string[];
  location: string;
  workModes: string;
  socialLinks: SocialLinks;
}
