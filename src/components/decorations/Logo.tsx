import type { FC } from "react";
import { siteConfig } from "@/lib/siteConfig";

const Logo: FC = () => {
  return (
    <a
      href="/"
      className="font-display text-2xl sm:text-3xl leading-none text-foreground whitespace-nowrap">
      {siteConfig.title}
    </a>
  );
};

export default Logo;
