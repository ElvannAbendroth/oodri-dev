import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const dismissalStorageKey = 'app:announcement-dismissed'

interface AnnouncementBannerProps {
  children?: React.ReactNode
  variant?: 'accent' | 'accent2' | 'accent3'
  href?: string
}

const variantClasses: Record<NonNullable<AnnouncementBannerProps['variant']>, string> = {
  accent: 'bg-accent text-accent-foreground',
  accent2: 'bg-accent2 text-accent2-foreground',
  accent3: 'bg-accent3 text-accent3-foreground',
}

export default function AnnouncementBanner({ children, variant = 'accent', href = '#' }: AnnouncementBannerProps) {
  const [isDismissed, setIsDismissed] = useState(true)

  useEffect(() => {
    try {
      setIsDismissed(window.localStorage.getItem(dismissalStorageKey) === 'true')
    } catch {
      setIsDismissed(false)
    }
  }, [])

  const dismiss = () => {
    setIsDismissed(true)
    try {
      window.localStorage.setItem(dismissalStorageKey, 'true')
    } catch {}
  }

  if (isDismissed) return null

  return (
    <div data-announcement-banner className={`theme-1 relative w-full text-center text-sm ${variantClasses[variant]}`}>
      <a href={href} className="block px-12 py-3">
        {children}
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        title="Dismiss announcement"
        className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
