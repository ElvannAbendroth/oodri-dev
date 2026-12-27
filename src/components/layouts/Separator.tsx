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
    <path d="M0 40H540C620 40 670 50 720 78C770 50 820 40 900 40H1440V96H0Z" />
    <g className="stroke-accent/40" fill="none" strokeWidth="1">
      <path d="M0 40H540C620 40 670 50 720 78C770 50 820 40 900 40H1440" vectorEffect="non-scaling-stroke" />
      <path d="M720 48L726 55L720 62L714 55Z" vectorEffect="non-scaling-stroke" />
    </g>
  </svg>
);

export default Separator;
