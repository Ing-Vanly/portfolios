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
      className={cn("flex items-center gap-1", className)}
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
        "relative isolate rounded-full px-3 py-1.5 text-sm font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground",
        // Hover: amber marker swipe behind the label.
        "before:absolute before:inset-x-2 before:inset-y-1.5 before:-z-10 before:origin-left before:scale-x-0 before:-skew-x-6 before:rounded-[2px] before:bg-accent/35 before:transition-transform before:duration-300 hover:before:scale-x-100 hover:before:bg-accent/40 aria-[current=page]:before:scale-x-100 aria-[current=page]:before:bg-accent/40 dark:hover:text-accent-foreground dark:hover:before:bg-accent dark:aria-[current=page]:text-accent-foreground dark:aria-[current=page]:before:bg-accent",
        // Active: three amber pixel blocks.
        "after:absolute after:bottom-0 after:left-1/2 after:size-[3px] after:translate-x-[-7px] after:scale-0 after:bg-accent after:opacity-0 after:shadow-[5px_0_0_0_var(--accent),10px_0_0_0_var(--accent)] after:transition-all after:duration-300 aria-[current=page]:after:scale-100 aria-[current=page]:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}
