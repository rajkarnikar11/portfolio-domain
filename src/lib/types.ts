export type IconKey =
  | "instagram"
  | "pdf"
  | "hourglass"
  | "search"
  | "cup"
  | "glass"
  | "bag"
  | "palette";

export type ProblemCard = { title: string; text: string; icon: IconKey };

export type ServicePreview =
  | "design"
  | "update"
  | "menu"
  | "booking"
  | "fast"
  | "hosting";

export type Service = { title: string; text: string; preview: ServicePreview };

export type Mockup = "cafe" | "bar" | "shop" | "studio";

export type AudienceTab = {
  tabLabel: string;
  heading: string;
  icon: IconKey;
  bullets: string[];
  mockup: Mockup;
};

export type FixItem = { problem: string; fix: string };
export type Stat = { value: string; label: string };
export type Step = { kicker: string; title: string; text: string };
export type Faq = { question: string; chip: string; answer: string };
export type ValueCard = { title: string; text: string };

export type WorkItem = {
  title: string;
  businessType: string;
  summary: string;
  url?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  allowPreview?: boolean;
};

export type SiteSettings = {
  email: string;
  location: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroText: string;
  aboutHeading: string;
  aboutLead: string;
  aboutParagraphs: string[];
  aboutValuesTitle: string;
  aboutValues: ValueCard[];
  aboutPhotoUrl?: string;
  yearsLine: string;
  nowLine: string;
  familiarTitle: string;
  familiarClosing: string;
  servicesTitle: string;
  audienceTitle: string;
  audienceIntro: string;
  fixTitle: string;
  fixIntro: string;
  stats: Stat[];
  stepsTitle: string;
  contactLabel: string;
  contactTitle: string;
  contactText: string;
};

export type SiteContent = {
  settings: SiteSettings;
  problems: ProblemCard[];
  services: Service[];
  audiences: AudienceTab[];
  fixes: FixItem[];
  steps: Step[];
  faqs: Faq[];
  work: WorkItem[];
};
