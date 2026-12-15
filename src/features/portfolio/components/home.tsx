import Link from "next/link"
import {
  decodeEmail,
  decodePhoneNumber,
  formatPhoneNumber,
} from "@/utils/string"
import { addQueryParams } from "@/utils/url"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { Markdown } from "@/components/markdown"
import { PostItem } from "@/features/blog/components/post-item"
import { getBlogPosts } from "@/features/doc/data/documents"
import { BrandMarkIsometric } from "@/features/portfolio/components/brand-mark-isometric"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"
import { USER } from "@/features/portfolio/data/user"

export function HomeHero() {
  const email = decodeEmail(USER.emailB64)
  const phone = formatPhoneNumber(decodePhoneNumber(USER.phoneNumberB64))

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6 sm:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={USER.avatar}
              alt=""
              className="size-11 rounded-full border border-line object-cover"
            />
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              Siem Reap, Cambodia
            </p>
          </div>

          <h1 className="mt-6 font-heading text-5xl/tight font-medium tracking-tight sm:text-6xl/tight">
            Ing Vanly<span className="text-accent">.</span>
          </h1>
          <p className="mt-3 font-heading text-2xl text-muted-foreground sm:text-3xl">
            {USER.jobTitle}
          </p>
          <p className="mt-5 max-w-md text-base/relaxed text-muted-foreground">
            {USER.bio} From the database and API to the last pixel, I build web
            products end to end.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent pr-4 pl-5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Let&apos;s talk
              <ArrowUpRightIcon className="size-4" aria-hidden />
            </a>
            <Link
              href="/blog"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-card/60 px-5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent/15"
            >
              Read the blog
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>

          <ul className="mt-9 grid max-w-md gap-2.5 text-sm">
            <li className="flex items-center gap-2">
              <MapPinIcon className="size-4 shrink-0 text-accent" aria-hidden />
              <span>{USER.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="size-4 shrink-0 text-accent" aria-hidden />
              <a
                href={`mailto:${email}`}
                className="break-all transition-colors hover:text-accent"
              >
                {email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="size-4 shrink-0 text-accent" aria-hidden />
              <a
                href={`tel:${decodePhoneNumber(USER.phoneNumberB64)}`}
                className="transition-colors hover:text-accent"
              >
                {phone}
              </a>
            </li>
          </ul>

          <div className="mt-7 flex items-center gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={addQueryParams(link.href, UTM_PARAMS)}
                target="_blank"
                rel="noopener"
                aria-label={link.title}
                className="flex size-9 items-center justify-center rounded-full border border-line bg-card/60 text-muted-foreground transition-colors hover:border-accent hover:text-foreground [&_svg]:size-4"
              >
                {SOCIAL_ICONS[link.name]}
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="rounded-4xl border border-line bg-card/70 p-3 shadow-[0_24px_70px_-40px_oklch(0.3_0.05_60/0.55)]">
            <BrandMarkIsometric />
          </div>
          <p className="mt-2.5 text-right font-mono text-[11px] text-muted-foreground">
            Click the mark. It clicks back.
          </p>
        </div>
      </div>
    </section>
  )
}

export function HomeAbout() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-16 sm:px-6 sm:pt-24">
      <div className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10">
        <div>
          <h2 className="font-heading text-4xl tracking-tight">About</h2>
          <div className="mt-3 h-0.5 w-10 rounded-full bg-accent" />
        </div>
        <div className="typeset typeset-description max-w-2xl [&_li]:ps-0.5 [&_ul]:ps-3.5">
          <Markdown>{USER.about}</Markdown>
        </div>
      </div>
    </section>
  )
}

const STACK_GROUPS = TECH_STACK.reduce<Record<string, typeof TECH_STACK>>(
  (acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  },
  {}
)

export function HomeStack() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pt-16 sm:px-6 sm:pt-24">
      <h2 className="font-heading text-4xl tracking-tight">Stack</h2>
      <div className="mt-3 h-0.5 w-10 rounded-full bg-accent" />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {Object.entries(STACK_GROUPS).map(([category, items]) => (
          <div
            key={category}
            className="rounded-2xl border border-line bg-card/50 p-5"
          >
            <h3 className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-3 py-1 font-mono text-xs transition-colors hover:border-accent hover:bg-accent/10 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
                  >
                    {item.icon}
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HomeBlog() {
  const posts = getBlogPosts().slice(0, 4)

  if (posts.length === 0) {
    return null
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-4xl tracking-tight">Writing</h2>
          <div className="mt-3 h-0.5 w-10 rounded-full bg-accent" />
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          All posts
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="overflow-hidden rounded-2xl border border-line bg-card/50 transition-colors hover:border-accent/60"
          >
            <PostItem post={post} headingAs="h3" imageLoading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  )
}
