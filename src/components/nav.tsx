import React from "react"
import type { Route } from "next"
import Link from "next/link"

import type { NavItem } from "@/types/nav"
import { cn } from "@/lib/utils"

export function Nav({
  items,
  activeId,
  className,
  exactMatch = false,
}: {
  items: NavItem<Route>[]
  activeId?: string
  className?: string
  exactMatch?: boolean
}) {
  return (
    <nav
      data-active-id={activeId}
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-line bg-card/70 p-1 shadow-[0_10px_30px_-18px_oklch(0.3_0.04_60/0.5)] backdrop-blur-md",
        className
      )}
    >
      {items.map(({ title, href }) => {
        const isActive = exactMatch
          ? activeId === href
          : activeId === href ||
            (href === "/" // Home page
              ? ["/", "/index"].includes(activeId || "")
              : activeId?.startsWith(href))

        return (
          <NavItem
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
          >
            {title}
          </NavItem>
        )
      })}
    </nav>
  )
}

export function NavItem({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "rounded-full px-3.5 py-1.5 text-sm font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground",
        "aria-[current=page]:bg-foreground aria-[current=page]:text-background aria-[current=page]:shadow-sm aria-[current=page]:hover:text-background",
        className
      )}
      {...props}
    />
  )
}
