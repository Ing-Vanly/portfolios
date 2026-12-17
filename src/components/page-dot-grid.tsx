"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"

/** Page-wide dot grid with a cursor spotlight, rendered behind page content. */
export function PageDotGrid() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      return
    }

    const spacing = 18
    const baseRadius = 0.9
    const activeRadius = 2.2
    const interactionRadius = 170

    const dotColor = isDark
      ? "rgba(244, 237, 226, 0.09)"
      : "rgba(43, 33, 24, 0.11)"
    const activeDotColor = isDark
      ? "rgba(242, 184, 92, 0.8)"
      : "rgba(201, 122, 22, 0.75)"

    const pointer = { x: -9999, y: -9999, active: false }
    let idleTimer: number | undefined
    let width = 0
    let height = 0
    let frame = 0

    const draw = () => {
      frame = 0
      ctx.clearRect(0, 0, width, height)

      const offsetX = (width % spacing) / 2
      const offsetY = (height % spacing) / 2

      for (let x = offsetX; x <= width; x += spacing) {
        for (let y = offsetY; y <= height; y += spacing) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          let radius = baseRadius
          let color = dotColor

          if (pointer.active && distance < interactionRadius) {
            const factor = 1 - distance / interactionRadius
            radius = baseRadius + (activeRadius - baseRadius) * factor
            color = activeDotColor
            ctx.globalAlpha = 0.25 + 0.75 * factor
          } else {
            ctx.globalAlpha = 1
          }

          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(draw)
      }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      schedule()
    }

    const handleMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
      schedule()
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        pointer.active = false
        schedule()
      }, 180)
    }

    const handleLeave = () => {
      pointer.active = false
      window.clearTimeout(idleTimer)
      schedule()
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", handleMove, { passive: true })
    window.addEventListener("pointerleave", handleLeave)

    return () => {
      if (frame) {
        cancelAnimationFrame(frame)
      }
      window.clearTimeout(idleTimer)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerleave", handleLeave)
    }
  }, [isDark])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  )
}
