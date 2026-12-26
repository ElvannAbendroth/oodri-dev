import { icons, type LucideProps } from 'lucide-react'
import type React from 'react'
import { CustomIcons, type CustomIconMap } from '@/components/ui/custom-icons'

type LucideIconKey = keyof typeof icons

export type IconKey = LucideIconKey | keyof CustomIconMap

interface IconProps extends LucideProps {
  name: IconKey
  customIcons?: CustomIconMap
}

const Icon: React.FC<IconProps> = ({ name, color, size, customIcons, ...props }) => {
  const mergedCustomIcons: CustomIconMap = {
    ...CustomIcons,
    ...customIcons,
  }
  const CustomIcon = mergedCustomIcons[name]
  if (CustomIcon) {
    return <CustomIcon color={color} size={size} {...props} />
  }

  const LucideIcon = icons[name as LucideIconKey]
  if (!LucideIcon) {
    throw new Error(`Wrong Icon: ${name}`)
  }

  return <LucideIcon color={color} size={size} {...props} />
}

export default Icon
