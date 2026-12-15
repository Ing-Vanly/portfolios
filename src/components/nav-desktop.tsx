"use client"

import { useEffect, useState } from "react"
import type { Route } from "next"
import { usePathname } from "next/navigation"

import type { NavItem as NavItemType } from "@/types/nav"
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee"
import { NavItem } from "@/components/nav"

type SectionLink = { href: Route; id: string }

export function NavDesktop({ items }: { items: NavItemType<Route>[] }) {
  const pathname = usePathname()
  const [homeSection, setHomeSection] = useState<Route | null>(null)

  useEffect(() => {
    if (pathname !== "/") {
      return
    }

    const sections: SectionLink[] = items.flatMap((item) => {
      const [path, hash] = item.href.split("#")
      if (!hash || (path && path !== "/")) {
        return []
      }
      return [{ href: item.href, id: hash }]
    })

    if (sections.length === 0) {
      return
    }

    const update = () => {
      const offset = 120
      let best: { href: Route; top: number } | null = null

      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (!el) {
          continue
        }
        const top = el.getBoundingClientRect().top
        if (top <= offset && (!best || top > best.top)) {
          best = { href: section.href, top }
        }
      }

      setHomeSection(best ? best.href : "/")
    }

    const raf = requestAnimationFrame(update)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [pathname, items])

  const activeId = pathname === "/" ? (homeSection ?? "/") : pathname

  return (
    <nav
      aria-label="Primary"
      className="relative mx-auto hidden max-w-md min-w-0 flex-1 md:block"
    >
      <Marquee>
        <MarqueeFade side="left" className="w-8" />
        <MarqueeFade side="right" className="w-8" />

        <MarqueeContent speed={30}>
          {items.map(({ title, href }) => {
            const isActive =
              activeId === href ||
              (href === "/"
                ? ["/", "/index"].includes(activeId || "")
                : activeId?.startsWith(href))

            return (
              <MarqueeItem key={href}>
                <NavItem
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                >
                  {title}
                </NavItem>
              </MarqueeItem>
            )
          })}
        </MarqueeContent>
      </Marquee>
    </nav>
  )
}
