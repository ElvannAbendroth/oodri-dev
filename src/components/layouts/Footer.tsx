import type { FC } from "react";
import Logo from "@/components/decorations/Logo";
import { navItems } from "@/components/layouts/navConfig";
import { siteConfig } from "@/lib/siteConfig";
import type { FooterLinksCol } from "@/lib/types";

const footerColumns: FooterLinksCol[] = [
  // {
  //   title: "Product",
  //   links: [
  //     { label: "Features", href: "/#features" },
  //     { label: "Get started", href: "#" },
  //   ],
  // },
  // {
  //   title: "Resources",
  //   links: [
  //     {
  //       label: "Astro Docs",
  //       href: "https://docs.astro.build",
  //       target: "_blank",
  //     },
  //     {
  //       label: "Tailwind CSS",
  //       href: "https://tailwindcss.com/docs",
  //       target: "_blank",
  //     },
  //   ],
  // },
  // {
  //   title: "Legal",
  //   links: [
  //     { label: "Privacy Policy", href: "#" },
  //     { label: "Terms of Service", href: "#" },
  //   ],
  // },
];

const socialLabels: Record<keyof typeof siteConfig.links, string> = {
  github: "GitHub",
  twitter: "X",
  instagram: "Instagram",
  youtube: "YouTube",
  behance: "Behance",
  linkedin: "LinkedIn",
};

const socialLinks = Object.entries(siteConfig.links)
  .filter(([, href]) => Boolean(href))
  .map(([key, href]) => ({
    label: socialLabels[key as keyof typeof socialLabels],
    href: href as string,
  }));

const Footer: FC = () => {
  return (
    <footer className="z-10 theme-3 bg-background text-foreground relative flex flex-col items-center py-14">
      <div className="max-w-layout w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-12 gap-y-8 md:gap-y-12 px-6">
        <div className="flex flex-col gap-6 items-center sm:items-start sm:col-span-2 lg:col-span-1">
          <Logo />
        </div>

        {footerColumns.map((col) => (
          <div
            key={col.title}
            className="flex flex-col gap-2 items-center sm:items-start text-center sm:text-left">
            <h4 className="typo-h3 text-xl">{col.title}</h4>
            <ul className="flex flex-col gap-1">
              {col.links.map((link) => (
                <li
                  key={link.label}
                  className="text-sm text-foreground/60 hover:text-foreground transition-colors">
                  <a
                    href={link.href}
                    target={link.target}
                    rel={link.target ? "noopener noreferrer" : undefined}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-layout w-full px-6 mt-10 mb-6">
        <div className="border-t border-foreground/10" />
      </div>

      <div className="max-w-layout w-full px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          {socialLinks.map((link) => (
            <li
              key={link.label}
              className="text-xs text-foreground/50 hover:text-foreground/60 transition-colors">
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-foreground/50 text-xs">
          &copy; {new Date().getFullYear()} {siteConfig.copyright}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
