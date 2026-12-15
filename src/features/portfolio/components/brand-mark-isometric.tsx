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

/**
 * The logomark extruded on an isometric grid. Every filled pixel of the
 * monogram is a solid block; the light source follows the cursor.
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
      className="h-auto w-full touch-manipulation overflow-visible [--face:color-mix(in_oklab,var(--foreground)_4%,var(--background))] [--front:color-mix(in_oklab,var(--foreground)_13%,var(--background))] [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--side:color-mix(in_oklab,var(--foreground)_8%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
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
            fill="var(--front)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path
            d={ISO_SIDES}
            fill="var(--side)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path
            d={ISO_TOPS}
            fill="var(--face)"
            stroke="var(--stroke)"
            strokeWidth="1"
          />
          <path d={ISO_TOPS} fill={`url(#${ids.facePattern})`} />
          <path
            d={ISO_TOPS}
            fill="none"
            stroke={`url(#${ids.radialGradient})`}
            strokeWidth="1"
          />
        </g>
      </motion.g>
    </motion.svg>
  )
}
