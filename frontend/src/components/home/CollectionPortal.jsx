import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import useMedia from '../../hooks/useMedia'

/**
 * Scroll transition from "Our Journey" into "Explore the Collection".
 * The journey ends on its maroon band; as you keep scrolling, the collection opens out of
 * that maroon as a growing circle with a gold rim — centred where the collection's plate
 * sits, like the plate being lifted out of the story — while its content settles from a
 * gentle zoom. Fully open once the collection reaches the top of the screen.
 */
export default function CollectionPortal({ children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const desktop = useMedia('(min-width: 1024px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 12%'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  // circle centre: over the plate (right/middle on desktop, lower right on phones)
  const at = desktop ? '27% 58%' : '50% 40%'
  const r = useTransform(p, [0, 1], [6, 118])
  const rim = useTransform(r, (v) => v + 0.9)
  const clip = useMotionTemplate`circle(${r}% at ${at})`
  const rimClip = useMotionTemplate`circle(${rim}% at ${at})`
  const scale = useTransform(p, [0, 1], [1.14, 1])
  const labelO = useTransform(p, [0, 0.3], [1, 0])
  const labelY = useTransform(p, [0, 0.3], [0, -30])

  if (reduce) return children

  return (
    <div ref={ref} className="relative isolate overflow-hidden bg-[#4A120E]">
      {/* a whisper of what's coming, fading as the circle opens */}
      <motion.p
        aria-hidden="true"
        style={{ opacity: labelO, y: labelY }}
        className="pointer-events-none absolute inset-x-0 top-[9%] z-0 text-center text-[11px] font-semibold tracking-[0.42em] text-gold-soft uppercase"
      >
        <span className="mx-auto mb-3 block h-8 w-px bg-gradient-to-b from-transparent to-gold-soft" />
        Explore the collection
      </motion.p>
      {/* gold rim, a hair wider than the opening */}
      <motion.div aria-hidden="true" style={{ clipPath: rimClip }} className="absolute inset-0 z-[1] bg-[linear-gradient(135deg,#D9B77E,#A87935_50%,#E8CFA0)]" />
      <motion.div style={{ clipPath: clip }} className="relative z-[2] will-change-[clip-path]">
        <motion.div style={{ scale }} className="origin-[27%_58%]">
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
