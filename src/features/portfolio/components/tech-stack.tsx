import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee"

import { EXPERIENCES } from "../data/experiences"
import { TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { Panel, PanelHeader, PanelTitle } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "stack"

export function TechStack() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Stack</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="relative overflow-hidden border-b border-line py-8">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-[1.8deg] opacity-50">
          <Marquee className="py-1.5">
            <MarqueeContent speed={22} direction="right">
              {MARQUEE_SKILLS.map((skill) => (
                <MarqueeItem
                  key={`ghost-${skill}`}
                  className="mx-0 flex items-center"
                >
                  <span className="px-4 font-mono text-sm font-semibold tracking-wide whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_var(--muted-foreground)]">
                    {skill}
                  </span>
                  <span className="text-sm text-muted-foreground/60">✦</span>
                </MarqueeItem>
              ))}
            </MarqueeContent>
          </Marquee>
        </div>

        <div className="-mx-4 rotate-[-2.5deg] sm:-mx-6">
          <Marquee className="bg-accent py-2.5 text-accent-foreground">
            <MarqueeContent speed={34} direction="left">
              {MARQUEE_SKILLS.map((skill) => (
                <MarqueeItem key={skill} className="mx-0 flex items-center">
                  <span className="px-4 text-base font-semibold tracking-wide whitespace-nowrap uppercase">
                    {skill}
                  </span>
                  <span className="text-accent-foreground/70">✦</span>
                </MarqueeItem>
              ))}
            </MarqueeContent>
          </Marquee>
        </div>
      </div>

      <div className="relative [--badge-height:--spacing(6)] [--col-left-width:--spacing(48)]">
        <div
          className="pointer-events-none absolute inset-y-0 left-(--col-left-width) -z-1 w-px border-r border-dashed border-line max-sm:hidden"
          aria-hidden
        />

        {Object.entries(groupByCategory(TECH_STACK)).map(
          ([category, items], index) => {
            const categoryId = `${ID}-${category
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "")}`

            return (
              <div
                key={category}
                className="grid items-start gap-y-2 border-b border-line py-4 last:border-none sm:grid-cols-[var(--col-left-width)_1fr]"
              >
                <div id={categoryId} className="pl-4 text-sm/(--badge-height)">
                  <span
                    className="mr-1.5 font-mono text-muted-foreground/80 select-none"
                    aria-hidden
                  >
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  {category}
                </div>

                <ul
                  aria-labelledby={categoryId}
                  className="flex flex-wrap gap-1.5 px-4"
                >
                  {items.map((item) => {
                    return (
                      <li key={item.key} className="flex">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener"
                          className="flex h-(--badge-height) items-center justify-center gap-1.25 bg-zinc-50/80 px-1.25 font-mono text-xs text-foreground inset-ring-1 inset-ring-border dark:bg-zinc-900/80 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground/80"
                        >
                          {item.icon}
                          {item.title}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          }
        )}
      </div>

      <div className="space-y-3 border-t border-line py-6">
        <Marquee>
          <MarqueeContent speed={26} direction="left">
            {PILL_SKILLS.filter((_, index) => index % 2 === 0).map((skill) => (
              <MarqueeItem key={`row1-${skill}`} className="mx-1.5">
                <StackPill title={skill} />
              </MarqueeItem>
            ))}
          </MarqueeContent>
        </Marquee>

        <Marquee>
          <MarqueeContent speed={22} direction="right">
            {PILL_SKILLS.filter((_, index) => index % 2 === 1).map((skill) => (
              <MarqueeItem key={`row2-${skill}`} className="mx-1.5">
                <StackPill title={skill} />
              </MarqueeItem>
            ))}
          </MarqueeContent>
        </Marquee>
      </div>
    </Panel>
  )
}

function groupByCategory(
  items: TechStackType[]
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  }, {})
}

const MARQUEE_SKILLS = Array.from(
  new Set([
    ...EXPERIENCES.flatMap((experience) =>
      experience.positions.flatMap((position) => position.skills ?? [])
    ),
    ...TECH_STACK.flatMap((item) => [item.title]),
  ])
)

const PILL_SKILLS = [
  "PHP",
  "Laravel",
  "Vue.js",
  "React",
  "JavaScript",
  "TypeScript",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Tailwind CSS",
  "WordPress",
  "Flutter",
  "Python",
  "Node.js",
  "Docker",
  "Git",
  "GitHub",
  "nginx",
  "Vercel",
]

const STACK_ICON_BY_TITLE = new Map(
  TECH_STACK.map((item) => [item.title, item.icon])
)

function StackPill({ title }: { title: string }) {
  const icon = STACK_ICON_BY_TITLE.get(title)
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card/40 px-4 py-1.5 text-sm whitespace-nowrap text-foreground/80 transition-colors hover:border-accent/60 hover:text-foreground [&_svg]:size-4 [&_svg]:text-muted-foreground">
      {icon ?? (
        <span className="flex size-4 items-center justify-center rounded-sm bg-muted font-mono text-[9px] font-bold text-muted-foreground">
          {title.slice(0, 2)}
        </span>
      )}
      {title}
    </span>
  )
}
