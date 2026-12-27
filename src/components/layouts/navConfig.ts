import type { icons } from "lucide-react";
import type { ButtonVariants } from "@/ui/button";

export type NavItem = {
  label: string;
  href: string;
  target?: string;
  icon?: keyof typeof icons;
  description?: string;
  group?: string;
  submenu?: NavItem[];
};

export type NavAction = {
  label: string;
  href: string;
  icon?: keyof typeof icons;
  target?: string;
  variant?: ButtonVariants["variant"];
};

export const navItems: NavItem[] = [
  // { label: "Home", href: "/#home" },
  { label: "Case studies", href: "/#selected-work" },
  { label: "Other projects", href: "/#other-projects" },
  { label: "Personal projects", href: "/#personal-projects" },
  // { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },

  // {
  //   label: "Resources",
  //   href: "#",
  //   submenu: [
  //     {
  //       label: "About",
  //       href: "https://docs.astro.build",
  //       target: "/about",
  //       description: "Guides and API reference for the framework.",
  //       icon: "BookOpen",
  //       group: "Learn",
  //     },
  //     {
  //       label: "Tailwind CSS",
  //       href: "https://tailwindcss.com/docs",
  //       target: "_blank",
  //       description: "Utility-first styling reference.",
  //       icon: "Palette",
  //       group: "Learn",
  //     },
  //     {
  //       label: "Radix UI",
  //       href: "https://www.radix-ui.com/primitives",
  //       target: "_blank",
  //       description: "Accessible, unstyled UI primitives.",
  //       icon: "Layers",
  //       group: "Libraries",
  //     },
  //   ],
  // },
];

export const navActions: NavAction[] = [
  {
    label: "Let's Chat!",
    href: "/contact",
    icon: "MessagesCircle",
    variant: "secondary",
  },
];
