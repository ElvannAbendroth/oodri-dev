import type { FC } from "react";
import logo from "@/assets/logo-white.png";
import { siteConfig } from "@/lib/siteConfig";

const Logo: FC = () => {
  return (
    <a
      href="/"
      aria-label={`${siteConfig.title} home`}>
      <img
        src={logo.src}
        alt={siteConfig.title}
        width={logo.width}
        height={logo.height}
        className="block h-7 w-auto sm:h-8"
      />
    </a>
  );
};

export default Logo;
