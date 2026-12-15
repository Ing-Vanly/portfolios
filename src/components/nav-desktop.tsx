"use client"

import { useEffect, useState } from "react"
import type { Route } from "next"
import { usePathname } from "next/navigation"

import type { NavItem } from "@/types/nav"
import { Nav } from "@/components/nav"

type SectionLink = { href: Route; id: string }

export function NavDesktop({ items }: { items: NavItem<Route>[] }) {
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

  return <Nav className="max-md:hidden" items={items} activeId={activeId} />
}
