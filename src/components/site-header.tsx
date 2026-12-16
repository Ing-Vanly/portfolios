import dynamic from "next/dynamic"
import Link from "next/link"
import { decodeEmail } from "@/utils/string"
import { ArrowUpRightIcon } from "lucide-react"

import { MAIN_NAV } from "@/config/site"
import { BrandMark } from "@/components/brand-mark"
import { NavDesktop } from "@/components/nav-desktop"
import { ScrollProgress } from "@/components/scroll-progress"
import { ThemeToggle } from "@/components/theme-toggle"
import { USER } from "@/features/portfolio/data/user"

const BrandContextMenu = dynamic(
  () => import("@/components/brand-context-menu")
)

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-clip border-b border-line bg-background/85 px-2 backdrop-blur-md">
      <div className="mx-auto flex h-(--header-height) items-center gap-2 group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <BrandContextMenu>
          <Link
            href="/"
            aria-label="Home"
            className="group flex shrink-0 items-center"
          >
            <BrandMark className="h-6 shrink-0 text-foreground transition-transform duration-300 group-hover:-rotate-3" />
          </Link>
        </BrandContextMenu>

        <NavDesktop items={MAIN_NAV} />

        <div className="ml-1 flex items-center gap-1">
          <ThemeToggle />
          <a
            href={`mailto:${decodeEmail(USER.emailB64)}`}
            className="ml-1.5 hidden h-8 shrink-0 items-center gap-1 rounded-full bg-accent pr-2.5 pl-3.5 text-sm font-medium whitespace-nowrap text-accent-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRightIcon className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
