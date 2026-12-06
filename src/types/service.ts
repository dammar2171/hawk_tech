export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string; // URL: /services/web-development
  title: string;
  category: string; // small label on cards
  shortDescription: string; // listing page cards
  description: string; // detail page intro
  image: string; // path inside /public
  icon: string; // lucide-react icon name
  features: ServiceFeature[];
  process: ServiceProcessStep[];
  technologies: string[];
  faqs: ServiceFaq[];
}