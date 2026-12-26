import React from "react";

interface SeparatorProps {
  className?: string;
}

const Separator: React.FC<SeparatorProps> = ({ className }) => (
  <svg
    className={`absolute bottom-[-1px] sm:bottom-[-0px] left-0 right-0 w-full ${className}`}
    viewBox="0 0 1440 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false">
    <path d="M0 56C105 56 135 76 240 76S375 42 480 42 615 72 720 72 855 46 960 46 1095 76 1200 76 1335 52 1440 52V96H0Z" />
    {/* <g className="fill-accent/30">
      <path d="M150 9C152 20 155 23 166 25C155 27 152 30 150 41C148 30 145 27 134 25C145 23 148 20 150 9Z" />
      <path d="M760 8C762 17 765 20 774 22C765 24 762 27 760 36C758 27 755 24 746 22C755 20 758 17 760 8Z" />
      <path d="M1295 8C1297 19 1300 22 1311 24C1300 26 1297 29 1295 40C1293 29 1290 26 1279 24C1290 22 1293 19 1295 8Z" />
    </g> */}
    {/* <g className="fill-accent/30">
      <circle cx="330" cy="27" r="4" />
      <circle cx="1010" cy="25" r="5" />
      <circle cx="1160" cy="38" r="3" />
    </g> */}
  </svg>
);

export default Separator;
