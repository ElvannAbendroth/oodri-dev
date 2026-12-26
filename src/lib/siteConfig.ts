import type { SiteConfig } from "./types";

// Paths to exclude from the sitemap, e.g. '/checkout/' or '/api/'
export const excludedSitemapPaths: string[] = [];

export const siteConfig: SiteConfig = {
  title: "Oodri",
  description: "Digital Designer & Developer",
  url: "https://www.example.com",
  ogImage: "/og-image.svg",
  links: {
    github: "https://github.com/ElvannAbendroth",
    behance: "https://www.behance.net/elvann",
    linkedin: "https://www.linkedin.com/in/oodri/",
  },
  copyright: "Your Company. All rights reserved.",
  gaId: "",
};
