import { Tag } from "@/components/ui/tag"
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

      <div className="space-y-2 border-b border-line py-3">
        <Marquee>
          <MarqueeFade side="left" className="w-12" />
          <MarqueeFade side="right" className="w-12" />
          <MarqueeContent speed={32} direction="right">
            {MARQUEE_SKILLS.filter((_, index) => index % 2 === 0).map(
              (skill) => (
                <MarqueeItem key={skill} className="mx-1">
                  <Tag className="px-3 py-1 whitespace-nowrap">{skill}</Tag>
                </MarqueeItem>
              )
            )}
          </MarqueeContent>
        </Marquee>

        <Marquee>
          <MarqueeFade side="left" className="w-12" />
          <MarqueeFade side="right" className="w-12" />
          <MarqueeContent speed={28} direction="left">
            {MARQUEE_SKILLS.filter((_, index) => index % 2 === 1).map(
              (skill) => (
                <MarqueeItem key={skill} className="mx-1">
                  <Tag className="px-3 py-1 whitespace-nowrap">{skill}</Tag>
                </MarqueeItem>
              )
            )}
          </MarqueeContent>
        </Marquee>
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
