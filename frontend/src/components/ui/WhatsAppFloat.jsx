import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { WhatsApp } from './Icons'
import { CONTACT } from '../../data/site'
import useMedia from '../../hooks/useMedia'

// ready-made message for bulk enquiries
const BULK_LINK = `${CONTACT.whatsappHref}?text=${encodeURIComponent(
  "Hi The Palm Story! I'd like to place a bulk order. Could you share bulk pricing, quantities and delivery details?",
)}`

/**
 * Floating WhatsApp button (homepage), fixed in the bottom-left corner — Karu the chat
 * mascot lives bottom-right. If Karu is dragged to the bottom-left, the button moves up
 * out of its way (see .wa-float in index.css). On phones the bubble sits above the button
 * so it stays clear of Karu; on wider screens it sits beside it.
 * A "1" notification badge and a speech bubble invite bulk orders. Closing the bubble hides
 * it (and the badge) only until the page is loaded again — every reload shows it afresh.
 */
export default function WhatsAppFloat() {
  const [dismissed, setDismissed] = useState(false)
  const [show, setShow] = useState(false)
  // Phones: while Karu's speech bubble is up, tuck ours away so the two never overlap;
  // it comes back when Karu's bubble closes. Wider screens have room for both.
  const phone = useMedia('(max-width: 639px)')
  const [karuTalking, setKaruTalking] = useState(false)
  useEffect(() => {
    const on = (e) => setKaruTalking(Boolean(e.detail))
    window.addEventListener('tps:karu-bubble', on)
    return () => window.removeEventListener('tps:karu-bubble', on)
  }, [])

  // the bubble pops up a moment after the page opens
  useEffect(() => {
    if (dismissed) return
    const t = setTimeout(() => setShow(true), 2500)
    return () => clearTimeout(t)
  }, [dismissed])

  const dismiss = () => {
    setShow(false)
    setDismissed(true)
  }

  return (
    <div className="wa-float fixed bottom-4 left-4 z-[64] flex flex-col-reverse items-start gap-2 sm:bottom-6 sm:left-6 sm:flex-row sm:items-end sm:gap-3">
      <a
        href={BULK_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={dismiss}
        aria-label={dismissed ? 'Bulk orders on WhatsApp' : 'Bulk orders on WhatsApp — 1 new message'}
        className="group relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-10px_rgba(18,140,70,0.75)] ring-4 ring-white/70 transition-transform duration-300 hover:scale-105"
      >
        {/* gentle pulse so it is noticed, off for visitors who prefer reduced motion */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping" aria-hidden="true" />
        <WhatsApp width={28} height={28} className="relative" />
        {/* notification badge */}
        {!dismissed && (
          <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#E53935] px-1 text-[11px] font-bold text-white ring-2 ring-white" aria-hidden="true">
            1
          </span>
        )}
      </a>

      <AnimatePresence>
        {show && !dismissed && !(phone && karuTalking) && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative w-[min(250px,calc(100vw-130px))] origin-bottom-left sm:mb-2 rounded-2xl rounded-bl-sm bg-white py-3 pr-8 pl-3.5 text-espresso shadow-[0_18px_40px_-16px_rgba(43,18,13,0.5)] ring-1 ring-gold/25"
          >
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#128C7E] uppercase">Bulk orders</p>
            <a href={BULK_LINK} target="_blank" rel="noopener noreferrer" onClick={dismiss} className="mt-0.5 block text-[13px] leading-snug hover:text-cocoa">
              <span className="font-semibold">Chat with us on WhatsApp</span> for bulk pricing.
            </a>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close bulk orders message"
              className="absolute top-2 right-2 grid h-6 w-6 place-items-center rounded-full text-cocoa-70 hover:bg-peach hover:text-cocoa"
            >
              <X size={13} strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
