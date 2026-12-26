import { useEffect, useState } from 'react'
import Icon from '@/ui/icon'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from '@/ui/navigation-menu'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/components/layouts/navConfig'

interface Props {
  navItems: NavItem[]
  pathname: string
  className?: string
}

export default function DesktopMenu({ navItems, pathname, className }: Props) {
  const [currentPath, setCurrentPath] = useState(pathname)
  const [openItem, setOpenItem] = useState<string | null>(null)

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(window.location.pathname)
      setOpenItem(null)
    }
    syncPath()
    document.addEventListener('astro:page-load', syncPath)
    return () => document.removeEventListener('astro:page-load', syncPath)
  }, [])

  const isActive = (href: string) => (href === '/' ? currentPath === '/' : currentPath.startsWith(href))

  return (
    <NavigationMenu
      aria-label="Main navigation"
      className={className}
      value={openItem}
      onValueChange={value => setOpenItem(typeof value === 'string' ? value : null)}
      delay={100}
      closeDelay={180}
    >
      <NavigationMenuList>
        {navItems.map(item => (
          <NavigationMenuItem key={item.href} value={item.href}>
            {item.submenu?.length ? (
              <>
                <NavigationMenuTrigger className={cn(isActive(item.href) && 'text-accent2')}>
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[560px] max-w-[calc(100vw-2rem)] grid-cols-2 gap-4 p-5">
                    {Array.from(new Set(item.submenu.map(subitem => subitem.group ?? ''))).map(group => (
                      <div key={group}>
                        {group && (
                          <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-foreground/50">
                            {group}
                          </h2>
                        )}
                        <ul className="space-y-1">
                          {item.submenu
                            ?.filter(subitem => (subitem.group ?? '') === group)
                            .map(subitem => (
                              <li key={subitem.href}>
                                <NavigationMenuLink
                                  href={subitem.href}
                                  target={subitem.target}
                                  active={isActive(subitem.href)}
                                  aria-current={isActive(subitem.href) ? 'page' : undefined}
                                  className="group flex items-start gap-3 p-3 hover:bg-foreground/5 data-[active]:bg-accent2/10"
                                >
                                  {subitem.icon && (
                                    <Icon
                                      name={subitem.icon}
                                      aria-hidden="true"
                                      className="mt-0.5 size-5 shrink-0 text-accent2 group-hover:text-accent3"
                                    />
                                  )}
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold leading-snug">{subitem.label}</span>
                                    {subitem.description && (
                                      <span className="mt-1 block text-xs leading-relaxed text-foreground/55">
                                        {subitem.description}
                                      </span>
                                    )}
                                  </span>
                                </NavigationMenuLink>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                href={item.href}
                target={item.target}
                active={isActive(item.href)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={navigationMenuTriggerStyle()}
              >
                {item.label}
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
