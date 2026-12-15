"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

import {
  ISO_ANGLE_RADIUS,
  ISO_ANGLE_VERTEX,
  ISO_FRONTS,
  ISO_HEIGHT,
  ISO_SIDES,
  ISO_TOPS,
  ISO_TRANSFORM,
  ISO_WIDTH,
} from "./brand-mark-iso-paths"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

const ANGLE = Math.PI / 6
const SLOPE = Math.tan(ANGLE)
const ARC_START = {
  x: ISO_ANGLE_VERTEX.x + ISO_ANGLE_RADIUS,
  y: ISO_ANGLE_VERTEX.y,
}
const ARC_END = {
  x: ISO_ANGLE_VERTEX.x + ISO_ANGLE_RADIUS * Math.cos(ANGLE),
  y: ISO_ANGLE_VERTEX.y + ISO_ANGLE_RADIUS * Math.sin(ANGLE),
}
const ANGLE_LABEL = {
  x: ISO_ANGLE_VERTEX.x + (ISO_ANGLE_RADIUS + 16) * Math.cos(ANGLE / 2),
  y: ISO_ANGLE_VERTEX.y + (ISO_ANGLE_RADIUS + 16) * Math.sin(ANGLE / 2),
}
const ANGLE_ARROW = "M0 0 8-3v6Z"

const GUIDE_LINES = [
  ...[-120, 120, 360, 600].map(
    (offset) => `M0 ${offset}L${ISO_WIDTH} ${offset - ISO_WIDTH * SLOPE}`
  ),
  ...[-120, 120, 360, 600].map(
    (offset) => `M0 ${offset}L${ISO_WIDTH} ${offset + ISO_WIDTH * SLOPE}`
  ),
]

/**
 * The logomark extruded on an isometric grid. Every filled pixel is a solid
 * block; the top faces carry the hatch, and the light follows the cursor.
 */
export function BrandMarkIsometric() {
  const id = useId()
  const ids = {
    facePattern: `brand-face-pattern-${id}`,
    radialGradient: `brand-radial-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)

  const [play] = useSound(metalClickSound)

  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, ISO_WIDTH]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  const cy = useSpring(useTransform(mouseY, [0, 1], [0, ISO_HEIGHT]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      return
    }

    if (window.matchMedia("(hover: none)").matches) {
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox={`0 0 ${ISO_WIDTH} ${ISO_HEIGHT}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.facePattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.radialGradient
          id={ids.radialGradient}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#fff]"
            stopColor="var(--color-zinc-700)"
          />
          <stop
            className="dark:[stop-color:var(--color-zinc-600)]"
            offset="1"
            stopColor="var(--color-zinc-400)"
            stopOpacity="0"
          />
        </motion.radialGradient>
      </defs>

      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        {GUIDE_LINES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <motion.g
        variants={{
          normal: { y: 0 },
          pressed: { y: 12 },
        }}
        transition={transition}
      >
        <g transform={ISO_TRANSFORM}>
          <path
            d={ISO_FRONTS}
            fill="var(--background)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path
            d={ISO_SIDES}
            fill="var(--background)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path
            d={ISO_TOPS}
            fill="var(--background)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path d={ISO_TOPS} fill={`url(#${ids.facePattern})`} />
          <path
            d={ISO_FRONTS + ISO_SIDES + ISO_TOPS}
            fill="none"
            stroke={`url(#${ids.radialGradient})`}
            strokeWidth="1"
          />
        </g>
      </motion.g>

      <g
        className="pointer-events-none text-dimension max-sm:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path
          d={`M${ISO_ANGLE_VERTEX.x} ${ISO_ANGLE_VERTEX.y}H${ARC_START.x + 12}`}
        />
        <path
          d={`M${ARC_START.x} ${ARC_START.y}A${ISO_ANGLE_RADIUS} ${ISO_ANGLE_RADIUS} 0 0 1 ${ARC_END.x} ${ARC_END.y}`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ARC_START.x} ${ARC_START.y}) rotate(90)`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ARC_END.x} ${ARC_END.y}) rotate(-60)`}
        />
        <text
          className="fill-dimension-foreground font-mono select-none"
          x={ANGLE_LABEL.x}
          y={ANGLE_LABEL.y}
          stroke="none"
          fontSize="12"
          textAnchor="middle"
          dominantBaseline="central"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
