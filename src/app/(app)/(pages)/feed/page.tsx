import type { Metadata, Route } from "next"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { getBlogPosts, getComponentDocs } from "@/features/doc/data/documents"

const title = "Feed"
const description = "Latest writing and components."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/feed",
  },
}

type FeedItem = {
  key: string
  kind: "Blog" | "Component"
  title: string
  description: string
  href: Route
  date: string
}

export default function FeedPage() {
  const posts: FeedItem[] = getBlogPosts().map((post) => ({
    key: `blog-${post.slug}`,
    kind: "Blog",
    title: post.metadata.title,
    description: post.metadata.description,
    href: `/blog/${post.slug}` as Route,
    date: post.metadata.createdAt,
  }))

  const components: FeedItem[] = getComponentDocs().map((doc) => ({
    key: `component-${doc.slug}`,
    kind: "Component",
    title: doc.metadata.title,
    description: doc.metadata.description,
    href: `/components/${doc.slug}` as Route,
    date: doc.metadata.createdAt,
  }))

  const items = [...posts, ...components].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-5xl tracking-tight">Feed</h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
        <a
          href="/blog/rss"
          target="_blank"
          rel="noopener"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-card/60 px-4 text-sm font-medium transition-colors hover:border-accent"
        >
          RSS feed
          <ArrowUpRightIcon className="size-3.5" aria-hidden />
        </a>
      </div>

      {items.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-card/50 p-6 text-muted-foreground">
          Nothing here yet. New posts and components will show up as they land.
        </p>
      ) : (
        <ol className="mt-10 space-y-4">
          {items.map((item) => (
            <li key={item.key}>
              <Link
                href={item.href}
                className="group block rounded-2xl border border-line bg-card/50 p-5 transition-colors hover:border-accent/60"
              >
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  <span className="rounded-full bg-accent/25 px-2 py-0.5 text-foreground">
                    {item.kind}
                  </span>
                  <time dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h2 className="mt-3 font-heading text-2xl tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
