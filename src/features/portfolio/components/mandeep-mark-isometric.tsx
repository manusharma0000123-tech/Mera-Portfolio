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

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

export function MandeepMarkIsometric() {
  const id = useId()
  const facePatternId = `mandeep-face-pattern-${id}`
  const radialGradientId = `mandeep-radial-gradient-${id}`
  const ref = useRef<SVGSVGElement>(null)

  const [play] = useSound(metalClickSound)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const cx = useSpring(useTransform(mouseX, [0, 1], [0, 556]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })
  const cy = useSpring(useTransform(mouseY, [0, 1], [0, 354]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (
      shouldReduceMotion ||
      !isInView ||
      window.matchMedia("(hover: none)").matches
    ) {
      return
    }

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX / window.innerWidth)
      mouseY.set(event.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isInView, mouseX, mouseY, shouldReduceMotion])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox="0 0 556 354"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={facePatternId}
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
          id={radialGradientId}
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
        <path d="M-477.55 756.57L1254.51 -243.41" />
        <path d="M977.37 788.58L-754.67 -211.42" />
      </g>

      <motion.g
        variants={{
          normal: { y: 0 },
          pressed: { y: 12 },
        }}
        transition={transition}
      >
        <text
          x="286"
          y="260"
          fill="var(--background)"
          stroke="var(--stroke)"
          strokeWidth="1.5"
          fontFamily="Arial, sans-serif"
          fontSize="300"
          fontWeight="700"
          letterSpacing="-18"
          textAnchor="middle"
          textLength="520"
          lengthAdjust="spacingAndGlyphs"
        >
          MS
        </text>
        <text
          x="278"
          y="244"
          fill={`url(#${facePatternId})`}
          stroke="var(--stroke)"
          strokeWidth="1.5"
          fontFamily="Arial, sans-serif"
          fontSize="300"
          fontWeight="700"
          letterSpacing="-18"
          textAnchor="middle"
          textLength="520"
          lengthAdjust="spacingAndGlyphs"
        >
          MS
        </text>
        <text
          x="278"
          y="244"
          fill={`url(#${radialGradientId})`}
          stroke="var(--stroke)"
          strokeWidth="1.5"
          fontFamily="Arial, sans-serif"
          fontSize="300"
          fontWeight="700"
          letterSpacing="-18"
          textAnchor="middle"
          textLength="520"
          lengthAdjust="spacingAndGlyphs"
        >
          MS
        </text>
      </motion.g>
    </motion.svg>
  )
}
