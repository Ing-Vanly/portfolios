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
}: {
  items: string[]
  className?: string
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <Marquee>
        <MarqueeFade side="left" className="w-8" />
        <MarqueeFade side="right" className="w-8" />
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
