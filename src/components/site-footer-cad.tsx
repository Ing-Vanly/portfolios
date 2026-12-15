import Link from "next/link"
import { decodeEmail } from "@/utils/string"
import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import {
  LICENSE,
  SITE_INFO,
  SOURCE_CODE_GITHUB_URL,
  UTM_PARAMS,
} from "@/config/site"
import { BrandMark } from "@/components/brand-mark"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

const EXPLORE_LINKS = [
  { title: "Blog", href: "/blog", external: false },
  { title: "Components", href: "/components", external: false },
  { title: "Blocks", href: "/blocks", external: false },
  { title: "Source code", href: SOURCE_CODE_GITHUB_URL, external: true },
  { title: LICENSE.name, href: LICENSE.url, external: true },
]

export function SiteFooterCad() {
  const email = decodeEmail(USER.emailB64)
  const year = new Date().getFullYear()

  return (
    <footer className="px-2 pt-8 pb-2">
      <div className="mx-auto max-w-7xl rounded-4xl bg-[#1b1612] text-[#f4ede2] ring-1 ring-black/5 dark:ring-white/5">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-6 shrink-0" />
                <span className="font-heading text-2xl/none font-medium tracking-tight">
                  Ing Vanly<span className="text-accent">.</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm/relaxed text-[#f4ede2]/65">
                {USER.bio}
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-full bg-accent pr-4 pl-5 text-sm font-medium text-[#1b1612] transition-transform hover:-translate-y-0.5"
              >
                {email}
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </a>
            </div>

            <div>
              <h2 className="font-heading text-lg">Explore</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#f4ede2]/70">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.title}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener"
                        className="transition-colors hover:text-accent"
                      >
                        {link.title}
                      </a>
                    ) : (
                      <Link
                        href={link.href as "/blog" | "/components" | "/blocks"}
                        className="transition-colors hover:text-accent"
                      >
                        {link.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-lg">Elsewhere</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#f4ede2]/70">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={addQueryParams(link.href, UTM_PARAMS)}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      {link.title}
                      <span className="text-[#f4ede2]/40">{link.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[11px] text-[#f4ede2]/45">
                {USER.address}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-[#f4ede2]/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {USER.displayName}. All rights reserved.
            </p>
            <p>{SITE_INFO.url.replace(/^https?:\/\//, "")}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
