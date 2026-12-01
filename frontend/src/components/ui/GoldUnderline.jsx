import { motion } from 'framer-motion'
import { EASE } from './Reveal'

/**
 * The site's standard heading underline: a fine, rounded gold line that draws in once
 * from left to right when the heading comes into view.
 * tone="light" for dark backgrounds, tone="dark" (default) for ivory/peach backgrounds.
 * Position it from the caller (usually `absolute left-0 -bottom-… w-full`).
 */
export default function GoldUnderline({ className = '', tone = 'dark', delay = 0.4 }) {
  const fill = tone === 'light' ? 'from-gold-soft via-[#F3E2C2] to-gold-soft' : 'from-gold via-gold-soft to-gold'
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-[3px] origin-left rounded-full bg-gradient-to-r ${fill} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: EASE }}
    />
  )
}
