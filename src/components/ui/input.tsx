import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'file:text-foreground placeholder:text-foreground/30 selection:bg-accent2 selection:text-accent2-foreground flex h-10 w-full min-w-0 rounded-full border border-white/10 bg-background/20 px-4 py-1 text-base backdrop-blur-sm transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'hover:border-white/20',
        'focus-visible:border-accent/60 focus-visible:ring-[3px] focus-visible:ring-accent/20',
        'aria-invalid:ring-destructive/20 aria-invalid:border-destructive',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
