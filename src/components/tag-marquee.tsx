"use client"

import { cn } from "@/lib/utils"
import { Tag } from "@/components/ui/tag"
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee"

export function TagMarquee({
  items,
  className,
  direction = "left",
}: {
  items: string[]
  className?: string
  direction?: "left" | "right"
}) {
  if (items.length === 0) {
    return null
  }

  return (
    <div className={cn("min-w-0", className)}>
      <Marquee>
        <MarqueeFade side="left" className="w-8" />
        <MarqueeFade side="right" className="w-8" />
        <MarqueeContent speed={28} direction={direction}>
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
