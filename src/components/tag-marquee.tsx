"use client"

import { cn } from "@/lib/utils"
import { Tag } from "@/components/ui/tag"
import {
  Marquee,
  MarqueeContent,
  MarqueeItem,
} from "@/components/kibo-ui/marquee"

export function TagMarquee({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  return (
    <div className={cn("min-w-0", className)}>
      {/* A mask fades the edges cleanly; an overlay fade leaves a visible box over hovered tags. */}
      <Marquee className="mask-[linear-gradient(to_right,transparent,black_2rem,black_calc(100%-2rem),transparent)]">
        <MarqueeContent speed={26}>
          {items.map((item) => (
            <MarqueeItem key={item} className="mx-1">
              <Tag className="whitespace-nowrap">{item}</Tag>
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </div>
  )
}
