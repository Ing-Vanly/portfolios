"use client"

import { useTheme } from "next-themes"

import { DotGridSpotlight } from "@/registry/components/dot-grid-spotlight"

export function CoverSpotlight() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <DotGridSpotlight
      spacing={12}
      baseRadius={1.1}
      activeRadius={2.4}
      interactionRadius={160}
      activeMaxAlpha={1}
      activeMinAlpha={0.35}
      dotColor={isDark ? "rgba(244, 237, 226, 0.16)" : "rgba(43, 33, 24, 0.18)"}
      activeDotColor={
        isDark ? "rgba(255, 205, 120, 0.95)" : "rgba(180, 102, 12, 0.95)"
      }
      className="z-1"
    />
  )
}
