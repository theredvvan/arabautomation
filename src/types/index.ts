export interface WorkProject {
  year: string;
  category: string;
  title: string;
  description: string;
  result: string;
  tools: string[];
  link?: { label: string; href: string };
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactMethod {
  label: string;
  value: string;
  href: string;
}
