import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'placeholder:text-foreground/30 flex field-sizing-content min-h-24 w-full rounded-2xl border border-white/10 bg-background/30 px-4 py-3 text-base backdrop-blur-sm transition-[color,box-shadow,border-color] outline-none hover:border-white/20 focus-visible:border-accent/60 focus-visible:ring-[3px] focus-visible:ring-accent/20 aria-invalid:ring-destructive/20 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
