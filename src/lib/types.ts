import type { icons } from "lucide-react";

export type SiteConfig = {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter?: string;
    github?: string;
    instagram?: string;
    youtube?: string;
    behance?: string;
    linkedin?: string;
  };
  copyright: string;
  gaId: string;
};

export type Feature = {
  icon: keyof typeof icons;
  title: string;
  description: string;
  href: string;
};

export type FooterLink = {
  label: string;
  href: string;
  target?: string;
};

export type FooterLinksCol = {
  title: string;
  links: FooterLink[];
};
