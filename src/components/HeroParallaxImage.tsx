import { cn } from '@/lib/utils'
import { useEffect, useRef } from 'react'

type HeroParallaxImageProps = {
  src: string
  alt: string
  customStyles?: string
  baseOpacity?: number
  mobileBaseOpacity?: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export default function HeroParallaxImage({
  src,
  alt,
  customStyles,
  baseOpacity = 0.9,
  mobileBaseOpacity = 0.6,
}: HeroParallaxImageProps) {
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const image = imageRef.current
    if (!image) return

    let animationFrame = 0
    let isVisible = true

    const updateImage = () => {
      animationFrame = 0
      if (!isVisible) return

      const scrollY = Math.max(0, window.scrollY)
      const maxScrollableY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const scaleProgress = clamp(scrollY / (maxScrollableY * 0.75), 0, 1)
      const scale = 1 + scaleProgress * 0.3
      const opacity = (window.innerWidth >= 1024 ? baseOpacity : mobileBaseOpacity) * (1 - scaleProgress)

      image.style.transform = `translate3d(0, -50px, 0) scale(${scale})`
      image.style.opacity = String(opacity)
    }

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateImage)
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible) scheduleUpdate()
    })

    observer.observe(image)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    scheduleUpdate()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [baseOpacity, mobileBaseOpacity])

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <img
        id="hero-image"
        src={src}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={cn(`absolute inset-0 h-full w-full object-cover object-center`, customStyles)}
        ref={imageRef}
        suppressHydrationWarning
        style={{
          transform: 'translate3d(0, -50px, 0) scale(1)',
          transformOrigin: 'center center',
          opacity: baseOpacity,
        }}
      />
    </div>
  )
}
