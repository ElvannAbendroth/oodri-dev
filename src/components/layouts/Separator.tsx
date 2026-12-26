import React from 'react'

interface SeparatorProps {
  className?: string
}

const Separator: React.FC<SeparatorProps> = ({ className }) => (
  <svg
    className={`absolute bottom-[-1px] sm:bottom-[-0px] left-0 right-0 w-full ${className}`}
    viewBox="0 0 1440 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M720 72C720 72 618 41.1191 360 15.3191C206.809 0 0 0 0 0V72V80H1440V72V0C1440 0 1233.19 0 1080 15.3191C822 41.1191 720 72 720 72Z"
    />
  </svg>
)

export default Separator
