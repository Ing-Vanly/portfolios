"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/**
 * Glowing scroll-driven timeline overlay. Fills down the vertical rail,
 * then turns right and sweeps across the bottom of the item.
 */
export function TimelineProgress({
  className,
  foot = true,
}: {
  className?: string
  foot?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const vFillRef = useRef<HTMLDivElement>(null)
  const hFillRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const vFill = vFillRef.current
    const hFill = hFillRef.current
    const dot = dotRef.current
    const parent = container?.parentElement
    if (!container || !vFill || !dot || !parent) {
      return
    }

    let frame = 0
    const SPLIT = foot ? 0.75 : 1

    const update = () => {
      frame = 0
      const rect = parent.getBoundingClientRect()
      const railRect = container.getBoundingClientRect()
      const vh = window.innerHeight
      const raw = (vh - rect.top) / Math.max(rect.height, 1)
      const progress = Math.min(1, Math.max(0, raw))

      const v = Math.min(1, progress / SPLIT)
      const h = Math.min(1, Math.max(0, (progress - SPLIT) / (1 - SPLIT)))

      const fillBottom = railRect.top + v * railRect.height
      // Queried per frame so branches mounted later (collapsible toggles, fast refresh) still light up.
      parent
        .querySelectorAll<HTMLElement>("[data-timeline-branch]")
        .forEach((branch) => {
          branch.dataset.active = String(
            branch.getBoundingClientRect().top <= fillBottom
          )
        })

      vFill.style.height = `${v * 100}%`
      vFill.style.opacity = progress > 0.005 ? "1" : "0"

      if (hFill) {
        hFill.style.width = `${h * 100}%`
        hFill.style.opacity = h > 0.01 ? "1" : "0"
      }

      dot.style.opacity = progress > 0.005 ? "1" : "0"
      if (h > 0) {
        dot.style.top = "100%"
        dot.style.left = `${h * 24}px`
      } else {
        dot.style.top = `${v * 100}%`
        dot.style.left = "0.5px"
      }
    }

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)

    return () => {
      if (frame) {
        cancelAnimationFrame(frame)
      }
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [foot])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn(
        // bottom-2.5 centers the foot on the last 20px row; m-0 cancels a parent space-y margin that would lift it.
        "pointer-events-none absolute top-0 right-0 bottom-2.5 m-0",
        className
      )}
    >
      <div
        ref={vFillRef}
        className="absolute top-0 left-0 w-px bg-accent opacity-0 shadow-[0_0_8px_var(--accent)] transition-[height,opacity] duration-150 ease-out"
      />

      {foot && (
        <div className="absolute bottom-0 left-0 h-px w-6">
          <div
            ref={hFillRef}
            className="h-px w-0 bg-accent opacity-0 shadow-[0_0_8px_var(--accent)] transition-[width,opacity] duration-150 ease-out"
          />
        </div>
      )}

      <span
        ref={dotRef}
        className="absolute size-2 -translate-1/2 rounded-full bg-accent opacity-0 shadow-[0_0_10px_var(--accent)] ring-2 ring-accent/30 transition-[top,left,opacity] duration-150 ease-out"
      />
    </div>
  )
}
