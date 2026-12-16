"use client"

import { useEffect, useRef } from "react"

/** Thin glowing reading-progress bar pinned to the bottom of the header. */
export function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fill = fillRef.current
    if (!fill) {
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      fill.style.transform = `scaleX(${progress})`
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
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"
    >
      <div
        ref={fillRef}
        className="size-full origin-left scale-x-0 bg-accent shadow-[0_0_10px_var(--accent)]"
      />
    </div>
  )
}
