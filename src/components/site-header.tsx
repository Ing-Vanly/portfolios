import dynamic from "next/dynamic"
import Link from "next/link"
import { decodeEmail } from "@/utils/string"
import { ArrowUpRightIcon } from "lucide-react"

import { MAIN_NAV } from "@/config/site"
import { BrandMark } from "@/components/brand-mark"
import { NavDesktop } from "@/components/nav-desktop"
import { NavItemGitHub } from "@/components/nav-item-github"
import { ThemeToggle } from "@/components/theme-toggle"
import blocks from "@/registry/__blocks__.json"
import { BOOKMARKS } from "@/features/bookmark/data"
import { sortBookmarksNewestFirst } from "@/features/bookmark/lib/sort"
import type { BookmarkPreview } from "@/features/bookmark/types"
import { getAllDocs } from "@/features/doc/data/documents"
import type { DocPreview } from "@/features/doc/types/document"
import { USER } from "@/features/portfolio/data/user"

const BrandContextMenu = dynamic(
  () => import("@/components/brand-context-menu")
)

const CommandMenu = dynamic(() => import("@/components/command-menu"))

export function SiteHeader() {
  const docs = getAllDocs()

  // Minimize data serialized to client component - only send necessary fields
  const docPreviews: DocPreview[] = docs.map((doc) => ({
    slug: doc.slug,
    title: doc.metadata.title,
    category: doc.metadata.category,
  }))

  const bookmarkPreviews: BookmarkPreview[] = sortBookmarksNewestFirst(
    BOOKMARKS
  ).map((bookmark) => ({
    title: bookmark.title,
    url: bookmark.url,
  }))

  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-clip border-b border-line bg-background/85 px-2 backdrop-blur-md">
      <div className="mx-auto flex h-(--header-height) items-center gap-2 group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <BrandContextMenu>
          <Link
            href="/"
            aria-label="Home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <BrandMark className="h-6 shrink-0 text-foreground transition-transform duration-300 group-hover:-rotate-3" />
            <span className="hidden font-heading text-xl/none font-medium tracking-tight sm:inline">
              Ing Vanly<span className="text-accent">.</span>
            </span>
          </Link>
        </BrandContextMenu>

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="ml-1 flex items-center gap-1">
          <div className="max-sm:*:data-[slot=command-menu-trigger]:hidden">
            <CommandMenu
              docs={docPreviews}
              blocks={blocks}
              bookmarks={bookmarkPreviews}
              enabledHotkeys
            />
          </div>
          <NavItemGitHub />
          <ThemeToggle />
          <a
            href={`mailto:${decodeEmail(USER.emailB64)}`}
            className="ml-1.5 hidden h-8 items-center gap-1 rounded-full bg-accent pr-2.5 pl-3.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRightIcon className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </header>
  )
}
