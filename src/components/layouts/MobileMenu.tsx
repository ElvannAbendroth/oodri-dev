import Icon from '@/ui/icon'
import { type FC, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/ui/sheet'
import { Button } from '@/ui/button'
import Logo from '@/components/decorations/Logo'
import type { NavItem, NavAction } from '@/components/layouts/navConfig'

interface MobileMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  navItems: NavItem[]
  navActions: NavAction[]
  pathname: string
}

export const MobileMenu: FC<MobileMenuProps> = ({ navItems, navActions, className, pathname, ...props }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const [currentPath, setCurrentPath] = useState(pathname)

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(window.location.pathname)
      setOpen(false)
    }
    syncPath()
    document.addEventListener('astro:page-load', syncPath)
    return () => document.removeEventListener('astro:page-load', syncPath)
  }, [])

  const toggleExpanded = (label: string) => {
    setExpandedItems(prev => (prev.includes(label) ? prev.filter(item => item !== label) : [...prev, label]))
  }

  const isActivePath = (href: string) => (href === '/' ? currentPath === '/' : currentPath.startsWith(href))

  return (
    <div className={cn('theme-1 flex gap-4 items-center', className)} {...props}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button icon={'Menu'} variant={'ghost'} size={'sm'} aria-label="Open navigation menu" />
        </SheetTrigger>
        <SheetContent
          side="right"
          className="theme-1 !w-full !max-w-full h-full bg-background text-foreground border-none md:hidden flex flex-col p-0"
          onClick={event => {
            if ((event.target as HTMLElement).closest('a[href]')) setOpen(false)
          }}
        >
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

          <div className="flex items-center px-6 pt-5 pb-2">
            <Logo />
          </div>

          <nav className="min-h-0 flex-1 flex flex-col px-6 overflow-y-auto py-4">
            <ul className="flex flex-col w-full">
              {navItems.map((item, index) => {
                const isExpanded = expandedItems.includes(item.label)
                const hasSubmenu = Boolean(item.submenu?.length)
                const linkClassName =
                  'min-w-0 font-display text-3xl sm:text-4xl leading-tight transition-colors duration-300 flex-1 text-foreground active:text-accent2 data-[state=active]:text-accent2'

                return (
                  <li
                    key={item.label}
                    className="group relative border-b border-foreground/10 last:border-0 flex flex-col"
                  >
                    <div className="flex items-center gap-4 py-5">
                      <span className="text-xs font-mono text-foreground/20 tabular-nums leading-none select-none w-6 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {hasSubmenu ? (
                        <button
                          onClick={() => toggleExpanded(item.label)}
                          data-nav-mobile-link
                          data-href={item.href}
                          data-state={isActivePath(item.href) ? 'active' : 'inactive'}
                          className={cn(linkClassName, 'text-left')}
                          aria-expanded={isExpanded}
                          aria-controls={`mobile-submenu-${index}`}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <a
                          data-nav-mobile-link
                          data-href={item.href}
                          data-state={isActivePath(item.href) ? 'active' : 'inactive'}
                          className={linkClassName}
                          href={item.href}
                          target={item.target}
                        >
                          {item.label}
                        </a>
                      )}

                      {hasSubmenu ? (
                        <Icon
                          name="ChevronDown"
                          className={`w-5 h-5 text-foreground/30 transition-transform duration-300 shrink-0 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      ) : (
                        <Icon
                          name="ArrowRight"
                          className="w-4 h-4 shrink-0 text-foreground/20 transition-all duration-300 group-hover:text-accent2 group-active:text-accent2 group-hover:translate-x-1 group-active:translate-x-1"
                        />
                      )}
                    </div>

                    {hasSubmenu && (
                      <div id={`mobile-submenu-${index}`} hidden={!isExpanded} className="pb-5 pl-10">
                        {Array.from(new Set(item.submenu?.map(subitem => subitem.group ?? '') ?? [])).map(group => (
                          <div key={group} className="mb-4 last:mb-0">
                            {group && (
                              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground/40">
                                {group}
                              </h3>
                            )}
                            <ul className="space-y-1">
                              {item.submenu
                                ?.filter(subitem => (subitem.group ?? '') === group)
                                .map(subitem => (
                                  <li key={subitem.href}>
                                    <a
                                      data-nav-mobile-link
                                      data-href={subitem.href}
                                      data-state={isActivePath(subitem.href) ? 'active' : 'inactive'}
                                      aria-current={isActivePath(subitem.href) ? 'page' : undefined}
                                      className="flex items-start gap-3 rounded-md py-3 text-foreground/80 active:bg-foreground/5 data-[state=active]:text-accent2"
                                      href={subitem.href}
                                      target={subitem.target}
                                    >
                                      {subitem.icon && (
                                        <Icon
                                          name={subitem.icon}
                                          aria-hidden="true"
                                          className="mt-0.5 size-5 shrink-0 text-accent2"
                                        />
                                      )}
                                      <span className="min-w-0">
                                        <span className="block text-sm font-semibold">{subitem.label}</span>
                                        {subitem.description && (
                                          <span className="mt-1 block text-xs leading-relaxed text-foreground/50">
                                            {subitem.description}
                                          </span>
                                        )}
                                      </span>
                                    </a>
                                  </li>
                                ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 px-6 py-5 border-t border-foreground/10">
            {navActions.map(action => (
              <a key={action.label} href={action.href} target={action.target} className="relative">
                <Button icon={action.icon} variant="accent2" size="sm">
                  {action.label}
                </Button>
              </a>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileMenu
