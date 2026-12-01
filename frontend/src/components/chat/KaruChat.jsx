import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, animate, useDragControls } from 'framer-motion'
import { X, Send, ShoppingBag, ArrowUpRight, RotateCcw, Move } from 'lucide-react'
import { reply, greeting } from '../../lib/karuBot'
import { useStore } from '../../context/StoreContext'
import { formatPrice, fromPrice, productImage, getProduct } from '../../data/products'
import { whatsappOrderLink, INSTAGRAM_URL } from '../../lib/orderLinks'
import { WhatsApp, Instagram } from '../ui/Icons'

const MASCOT = (mood) => `/images/mascot/${mood}.webp`
const STORE_KEY = 'tps.karu'
const EASE = [0.22, 1, 0.36, 1]
const CORNER_KEY = 'tps.karuCorner'
// launcher position per corner (top corners sit below the header)
const SPOT = {
  br: 'right-3 bottom-3 sm:right-5 sm:bottom-5',
  bl: 'left-3 bottom-3 sm:left-5 sm:bottom-5',
  tr: 'right-3 top-[124px] sm:right-5 sm:top-[132px]',
  tl: 'left-3 top-[124px] sm:left-5 sm:top-[132px]',
}
// chat panel per corner (phones always use a bottom sheet)
const PANEL = {
  br: 'sm:right-5 sm:bottom-5',
  bl: 'sm:left-5 sm:bottom-5',
  tr: 'sm:right-5 sm:top-[124px] sm:bottom-auto',
  tl: 'sm:left-5 sm:top-[124px] sm:bottom-auto',
}
const ORIGIN = { br: 'bottom right', bl: 'bottom left', tr: 'top right', tl: 'top left' }
const TAIL = { br: 'rounded-br-sm', bl: 'rounded-bl-sm', tr: 'rounded-tr-sm', tl: 'rounded-tl-sm' }
// Karu always starts in the bottom-right corner when the site opens. A corner the visitor
// picks lasts for this visit (across pages) but is not saved, so a fresh load starts here again.
const START_CORNER = 'br'
try {
  localStorage.removeItem(CORNER_KEY) // clear the corner older versions saved
} catch {
  /* storage blocked */
}

const load = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY)) || null
  } catch {
    return null
  }
}

/**
 * Karu — the Karupatti mascot. Always starts in the bottom-right corner when the site opens,
 * and can be moved to any of the four corners at any time (kept while browsing this visit):
 *   • drag Karu (closed) and let go — it snaps to the nearest corner
 *   • in the open chat, use the "Move chat" corner picker (works on every device)
 *   • on desktop, drag the open chat by its header and let go in another corner
 * A floating launcher (bobs, winks on hover, says hello once per session)
 * opens a chat panel. Karu's face changes with every reply.
 */
export default function KaruChat() {
  const { addToCart } = useStore()
  const saved = load()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => saved?.messages || [{ from: 'bot', ...greeting() }])
  const [mood, setMood] = useState('happy')
  const [typing, setTyping] = useState(false)
  const [text, setText] = useState('')
  const [hint, setHint] = useState(false)
  const [hover, setHover] = useState(false)
  const [fresh, setFresh] = useState(!saved) // unread dot until the first chat
  const listRef = useRef(null)
  const inputRef = useRef(null)

  // ── drag to any corner ──
  const [corner, setCorner] = useState(START_CORNER)
  const [snap, setSnap] = useState(0) // bumps on every drop, even onto the same corner
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef(null)
  const bounds = useRef(null)
  const lastRect = useRef(null)
  const moved = useRef(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const isTop = corner[0] === 't'
  const isLeft = corner[1] === 'l'

  const saveCorner = (next) => setCorner(next) // kept for this visit only

  // ── the open chat panel can move too ──
  const panelRef = useRef(null)
  const panelRect = useRef(null)
  const [panelSnap, setPanelSnap] = useState(0)
  const [pickerOpen, setPickerOpen] = useState(false)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const panelDrag = useDragControls()
  const canDragPanel = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 640px) and (pointer: fine)').matches

  const movePanel = (next) => {
    if (panelRef.current) panelRect.current = panelRef.current.getBoundingClientRect()
    saveCorner(next)
    setPanelSnap((n) => n + 1)
    setPickerOpen(false)
  }
  const onPanelDragEnd = (e) => {
    const r = panelRef.current?.getBoundingClientRect()
    if (!r) return
    const cx = typeof e?.clientX === 'number' ? e.clientX : r.left + r.width / 2
    const cy = typeof e?.clientY === 'number' ? e.clientY : r.top + r.height / 2
    movePanel((cy < window.innerHeight / 2 ? 't' : 'b') + (cx < window.innerWidth / 2 ? 'l' : 'r'))
  }
  // glide the panel from where it was into its new corner
  useLayoutEffect(() => {
    const prev = panelRect.current
    if (!prev || !panelRef.current) return
    panelRect.current = null
    px.set(0)
    py.set(0)
    const now = panelRef.current.getBoundingClientRect()
    px.set(prev.left - now.left)
    py.set(prev.top - now.top)
    const spring = { type: 'spring', stiffness: 260, damping: 28 }
    animate(px, 0, spring)
    animate(py, 0, spring)
  }, [panelSnap]) // eslint-disable-line react-hooks/exhaustive-deps

  // panel entrance: slide in from its corner's side
  useEffect(() => {
    if (!open) return
    px.set(0)
    py.set(isTop ? -40 : 40)
    animate(py, 0, { duration: 0.45, ease: EASE })
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const onDragEnd = (e) => {
    setDragging(false)
    // swallow only the click that ends this drag; the next tap opens the chat as usual
    setTimeout(() => (moved.current = false), 120)
    const r = dragRef.current?.getBoundingClientRect()
    if (!r) return
    lastRect.current = r
    // corner = the screen quarter where the pointer was let go (falls back to Karu's centre)
    const pointerX = typeof e?.clientX === 'number' ? e.clientX : r.left + r.width / 2
    const pointerY = typeof e?.clientY === 'number' ? e.clientY : r.top + r.height / 2
    const next = (pointerY < window.innerHeight / 2 ? 't' : 'b') + (pointerX < window.innerWidth / 2 ? 'l' : 'r')
    saveCorner(next)
    setSnap((n) => n + 1)
  }

  // glide from where Karu was dropped into the new corner
  useLayoutEffect(() => {
    const prev = lastRect.current
    if (!prev || !dragRef.current) return
    lastRect.current = null
    x.set(0)
    y.set(0)
    const now = dragRef.current.getBoundingClientRect()
    x.set(prev.left - now.left)
    y.set(prev.top - now.top)
    const spring = { type: 'spring', stiffness: 320, damping: 26 }
    animate(x, 0, spring)
    animate(y, 0, spring)
  }, [snap]) // eslint-disable-line react-hooks/exhaustive-deps

  const openChat = () => {
    if (moved.current) {
      moved.current = false // that was a drag, not a tap
      return
    }
    setOpen(true)
  }

  // Karu re-appears (chat closed) exactly in its corner — never with a leftover drag offset
  useEffect(() => {
    if (open) return
    x.stop()
    y.stop()
    x.set(0)
    y.set(0)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  // persist this session's conversation
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ messages: messages.slice(-40) }))
    } catch {
      /* storage blocked */
    }
  }, [messages])

  // friendly hello bubble, once per session, after the page settles
  useEffect(() => {
    let shown = false
    try {
      shown = sessionStorage.getItem('tps.karuHint') === '1'
    } catch {
      /* ignore */
    }
    if (shown) return
    const t = setTimeout(() => {
      setHint(true)
      try {
        sessionStorage.setItem('tps.karuHint', '1')
      } catch {
        /* ignore */
      }
    }, 9000)
    const h = setTimeout(() => setHint(false), 17000)
    return () => {
      clearTimeout(t)
      clearTimeout(h)
    }
  }, [])

  // ── order nudge: Karu gets excited and recommends ordering straight on WhatsApp or Instagram
  //    (once per page per visit). Shop / collection / product / gifting pages: after 2.6s.
  //    Home page: after 8s. ──
  const { pathname } = useLocation()
  const [nudge, setNudge] = useState(null)
  useEffect(() => {
    const shopping = /^\/(shop|collections|product|gifting)(\/|$)/.test(pathname)
    const home = pathname === '/'
    if (!shopping && !home) return
    let seen = []
    try {
      seen = JSON.parse(sessionStorage.getItem('tps.karuNudged') || '[]')
    } catch {
      /* ignore */
    }
    if (seen.includes(pathname)) return
    const slug = pathname.startsWith('/product/') ? pathname.split('/')[2] : null
    const product = slug ? getProduct(slug) : null
    let hide
    const reveal = () => {
      setHint(false)
      setNudge(
        product
          ? { title: `Order the ${product.name.replace(/^The /, '')} in one tap`, wa: whatsappOrderLink(product.name) }
          : { title: home ? 'Like what you see? Order in one tap' : 'Order in one tap', wa: whatsappOrderLink() },
      )
      try {
        sessionStorage.setItem('tps.karuNudged', JSON.stringify([...seen, pathname].slice(-30)))
      } catch {
        /* ignore */
      }
      hide = setTimeout(() => setNudge(null), 15000)
    }

    const show = setTimeout(reveal, home ? 8000 : 2600)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
      setNudge(null)
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    setNudge(null)
    setHint(false)
    setFresh(false)
    setTimeout(() => inputRef.current?.focus(), 350)
    const k = (e) => {
      if (e.key !== 'Escape') return
      setPickerOpen(false)
      setOpen(false)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  const send = (raw) => {
    const q = raw.trim()
    if (!q || typing) return
    setMessages((m) => [...m, { from: 'user', text: q }])
    setText('')
    setTyping(true)
    setMood('thinking')
    const r = reply(q)
    setTimeout(() => {
      setTyping(false)
      setMood(r.mood || 'happy')
      setMessages((m) => [...m, { from: 'bot', ...r }])
    }, 600 + Math.min(900, r.text.length * 8))
  }

  const reset = () => {
    setMessages([{ from: 'bot', ...greeting() }])
    setMood('wink')
  }

  const add = (p) => {
    addToCart(p.slug, p.variants[0].id, 1, { open: false })
    setMood('excited')
    setMessages((m) => [
      ...m,
      {
        from: 'bot',
        text: `Added ${p.name} to your bag! Check out whenever you’re ready — or if you’d rather order in a chat, we’re on WhatsApp and Instagram.`,
        mood: 'excited',
        links: [
          { label: 'Order on WhatsApp', href: whatsappOrderLink(p.name), kind: 'whatsapp' },
          { label: 'DM on Instagram', href: INSTAGRAM_URL, kind: 'instagram' },
        ],
        chips: ['Gift ideas', 'Shipping'],
      },
    ])
  }

  const lastBot = [...messages].reverse().find((m) => m.from === 'bot')

  return (
    <>
      {/* ── launcher ── */}
      <AnimatePresence>
        {!open && (
          <motion.div
            key="launcher"
            ref={dragRef}
            drag
            dragConstraints={bounds}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => {
              moved.current = true
              setDragging(true)
              setHint(false)
              setNudge(null)
            }}
            onDragEnd={onDragEnd}
            style={{ x, y }}
            data-corner={corner}
            className={`karu-launcher fixed z-[65] ${SPOT[corner]} ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
          <motion.div
            className={`flex gap-2 ${isTop ? 'items-start' : 'items-end'} ${isLeft ? 'flex-row-reverse' : ''}`}
            initial={{ opacity: 0, y: isTop ? -30 : 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: dragging ? 1.08 : 1 }}
            exit={{ opacity: 0, y: isTop ? -20 : 20, scale: 0.8 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <AnimatePresence mode="wait">
              {nudge && (
                <motion.div
                  key="nudge"
                  role="status"
                  initial={{ opacity: 0, x: isLeft ? -14 : 14, y: isTop ? -6 : 6, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: isLeft ? -10 : 10, scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`relative w-[min(224px,calc(100vw-128px))] cursor-default rounded-2xl bg-white px-3.5 pt-3 pb-3.5 text-left shadow-[0_12px_30px_-16px_rgba(43,18,13,0.45)] ring-1 ring-gold/20 ${isTop ? 'mt-10' : 'mb-10'} ${TAIL[corner]}`}
                >
                  <p className="pr-5 text-[13px] leading-snug font-medium text-espresso">{nudge.title}</p>
                  <div className="mt-2.5 flex gap-2">
                    <a
                      href={nudge.wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Order on WhatsApp"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-medium text-espresso ring-1 ring-cocoa/15 transition-colors hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]"
                    >
                      <WhatsApp width={14} height={14} className="text-[#25D366] [a:hover_&]:text-white" /> WhatsApp
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message us on Instagram"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[11.5px] font-medium text-espresso ring-1 ring-cocoa/15 transition-colors hover:bg-[#DD2A7B] hover:text-white hover:ring-[#DD2A7B]"
                    >
                      <Instagram width={14} height={14} className="text-[#DD2A7B] [a:hover_&]:text-white" /> Instagram
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss"
                    onClick={() => setNudge(null)}
                    className="absolute top-2 right-2 grid h-5 w-5 place-items-center rounded-full text-cocoa-70 hover:bg-peach hover:text-cocoa"
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              )}
              {!nudge && hint && (
                <motion.button
                  type="button"
                  onClick={openChat}
                  initial={{ opacity: 0, x: isLeft ? -10 : 10, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: isLeft ? -10 : 10, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`relative max-w-[200px] rounded-2xl bg-white px-4 py-3 text-left text-[13px] leading-snug text-espresso shadow-[0_14px_30px_-12px_rgba(43,18,13,0.45)] ring-1 ring-gold/25 ${isTop ? 'mt-12' : 'mb-12'} ${TAIL[corner]}`}
                >
                  <span className="block font-serif text-[15px] font-semibold text-cocoa">Vanakkam!</span>
                  I’m Karu. Need a sweet suggestion?
                  <span className="mt-1 block text-[11px] text-cocoa-70">Tip: drag me to any corner.</span>
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label="Dismiss"
                    onClick={(e) => {
                      e.stopPropagation()
                      setHint(false)
                    }}
                    className={`absolute -top-2 grid h-5 w-5 place-items-center rounded-full bg-espresso text-ivory ${isLeft ? '-right-2' : '-left-2'}`}
                  >
                    <X size={11} />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={openChat}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              aria-label="Chat with Karu, our helper"
              title="Chat with Karu — drag to move to any corner"
              whileTap={{ scale: 0.88, rotate: -6 }}
              className="relative grid h-[84px] w-[84px] place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#FFF8EC,#F3E2C8)] shadow-[0_16px_34px_-12px_rgba(43,18,13,0.55)] ring-2 ring-gold/50 sm:h-24 sm:w-24"
            >
              {/* soft pulse ring */}
              <motion.span
                className="absolute inset-0 rounded-full ring-2 ring-gold/60"
                animate={{ scale: [1, 1.25], opacity: [0.7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.img
                src={MASCOT(nudge ? 'excited' : hover ? 'wink' : 'front')}
                alt=""
                className="relative -mt-3 h-[96px] w-auto drop-shadow-[0_6px_6px_rgba(43,18,13,0.3)] sm:h-[108px]"
                animate={nudge ? { y: [0, -14, 0, -7, 0], rotate: [0, -6, 5, -3, 0] } : hover ? { rotate: [0, -8, 6, 0], y: -4 } : { y: [0, -5, 0] }}
                transition={nudge ? { duration: 1.1, repeat: Infinity, repeatDelay: 1.4 } : hover ? { duration: 0.6 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              {fresh && <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-cocoa px-1 text-[10px] font-semibold text-ivory ring-2 ring-ivory">1</span>}
            </motion.button>
          </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* area Karu can be dragged within */}
      <div ref={bounds} aria-hidden="true" className="pointer-events-none fixed inset-2 -z-10" />

      {/* ── chat panel ── */}
      <AnimatePresence>
        {open && (
          <motion.section
            ref={panelRef}
            role="dialog"
            aria-label="Chat with Karu"
            data-lenis-prevent
            drag
            dragListener={false}
            dragControls={panelDrag}
            dragMomentum={false}
            dragConstraints={bounds}
            dragElastic={0.08}
            onDragEnd={onPanelDragEnd}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ transformOrigin: ORIGIN[corner], x: px, y: py }}
            className={`fixed inset-x-2 bottom-2 z-[65] flex h-[78svh] flex-col overflow-hidden rounded-[26px] bg-[#FFFBF5] shadow-[0_30px_80px_-30px_rgba(43,18,13,0.6)] ring-1 ring-gold/25 sm:inset-x-auto sm:h-[600px] sm:max-h-[calc(100svh-144px)] sm:w-[390px] ${PANEL[corner]}`}
          >
            {/* header */}
            <header
              onPointerDown={(e) => {
                if (e.target.closest('button') || !canDragPanel()) return
                panelDrag.start(e)
              }}
              title="Drag to move the chat to another corner"
              className="relative flex items-center gap-3 bg-[linear-gradient(120deg,#4A120E,#6A2A14_60%,#5D1713)] px-4 pt-3 pb-3 text-ivory sm:cursor-grab sm:active:cursor-grabbing"
            >
              <div className="relative h-14 w-14 shrink-0 rounded-full bg-[radial-gradient(circle_at_50%_35%,#FFF8EC,#E9D3B0)] ring-2 ring-gold/60">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={typing ? 'thinking' : mood}
                    src={MASCOT(typing ? 'thinking' : mood)}
                    alt={`Karu looking ${typing ? 'thoughtful' : mood}`}
                    className="absolute -top-2 left-1/2 h-16 w-auto max-w-none -translate-x-1/2"
                    initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  />
                </AnimatePresence>
                <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full bg-[#6E8C34] ring-2 ring-[#5D1713]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg leading-tight font-semibold">Karu</p>
                <p className="text-[11px] text-gold-soft">{typing ? 'Karu is thinking…' : 'Your Karupatti guide · here to help'}</p>
              </div>
              <CornerPicker corner={corner} open={open && pickerOpen} setOpen={setPickerOpen} onPick={movePanel} />
              <button onClick={reset} aria-label="Start a new chat" className="grid h-8 w-8 place-items-center rounded-full text-ivory/80 hover:bg-white/10 hover:text-ivory">
                <RotateCcw size={15} />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-full text-ivory/80 hover:bg-white/10 hover:text-ivory">
                <X size={18} />
              </button>
            </header>

            {/* quickest way to order */}
            <div className="flex items-center gap-2 border-b border-gold/15 bg-[#FBF3E6] px-4 py-2.5">
              <span className="mr-auto text-[10.5px] font-semibold tracking-[0.14em] text-cocoa-70 uppercase">Order faster</span>
              <a href={whatsappOrderLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-semibold text-white hover:brightness-95">
                <WhatsApp width={14} height={14} /> WhatsApp
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#F58529,#DD2A7B_50%,#8134AF)] px-3 py-1.5 text-[11px] font-semibold text-white hover:brightness-95">
                <Instagram width={14} height={14} /> Instagram
              </a>
            </div>

            {/* messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <Message key={i} m={m} onChip={send} onAdd={add} onNavigate={() => setOpen(false)} last={m === lastBot} />
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1.5 pl-1">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} className="h-2 w-2 rounded-full bg-gold" animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }} />
                  ))}
                </motion.div>
              )}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(text)
              }}
              className="flex items-center gap-2 border-t border-gold/20 bg-white/70 px-3 py-3"
            >
              <input
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Ask Karu about sweets, gifts, delivery…"
                aria-label="Message Karu"
                className="min-w-0 flex-1 rounded-full bg-peach px-4 py-2.5 text-sm text-espresso placeholder:text-cocoa-70/70 focus:ring-2 focus:ring-gold/40 focus:outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                disabled={!text.trim() || typing}
                aria-label="Send"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-b from-cocoa to-espresso text-ivory shadow-md transition-opacity disabled:opacity-40"
              >
                <Send size={16} />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}

/** "Move chat" button with a 2×2 grid of corners to choose from */
function CornerPicker({ corner, open, setOpen, onPick }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation() // Escape closes just the picker, not the whole chat
      setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    window.addEventListener('keydown', esc, true)
    return () => {
      document.removeEventListener('pointerdown', away)
      window.removeEventListener('keydown', esc, true)
    }
  }, [open, setOpen])
  const SPOTS = [
    ['tl', 'Top left'],
    ['tr', 'Top right'],
    ['bl', 'Bottom left'],
    ['br', 'Bottom right'],
  ]
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Move chat to another corner"
        aria-expanded={open}
        className={`grid h-8 w-8 place-items-center rounded-full hover:bg-white/10 hover:text-ivory ${open ? 'bg-white/15 text-ivory' : 'text-ivory/80'}`}
      >
        <Move size={15} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Choose a corner"
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-10 right-0 z-10 w-44 rounded-2xl bg-white p-3 text-espresso shadow-[0_18px_40px_-16px_rgba(43,18,13,0.55)] ring-1 ring-gold/25"
          >
            <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-cocoa-70 uppercase">Move chat to</p>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-peach p-1.5">
              {SPOTS.map(([id, label]) => {
                const on = corner === id
                return (
                  <button
                    key={id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={on}
                    aria-label={label}
                    title={label}
                    onClick={() => onPick(id)}
                    className={`relative h-11 rounded-lg ring-1 transition-colors ${on ? 'bg-cocoa ring-cocoa' : 'bg-white ring-gold/25 hover:bg-[#F6E9D6]'}`}
                  >
                    <span className={`absolute h-2.5 w-2.5 rounded-full ${on ? 'bg-gold-soft' : 'bg-gold'} ${id[0] === 't' ? 'top-1.5' : 'bottom-1.5'} ${id[1] === 'l' ? 'left-1.5' : 'right-1.5'}`} />
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Message({ m, onChip, onAdd, onNavigate, last }) {
  if (m.from === 'user')
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
        <p className="max-w-[80%] rounded-2xl rounded-br-sm bg-gradient-to-b from-cocoa to-espresso px-4 py-2.5 text-[13.5px] leading-snug text-ivory">{m.text}</p>
      </motion.div>
    )

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="space-y-2">
      <div className="flex items-end gap-2">
        <img src={MASCOT(m.mood || 'happy')} alt="" className="h-9 w-auto shrink-0" />
        <p className="max-w-[82%] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[13.5px] leading-snug text-espresso shadow-sm ring-1 ring-gold/15">{m.text}</p>
      </div>

      {m.products?.length > 0 && (
        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 pl-[3.25rem]">
          {m.products.map((p) => (
            <div key={p.slug} className="w-[150px] shrink-0 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gold/15">
              <Link to={`/product/${p.slug}`} onClick={onNavigate} className="block">
                <img src={productImage(p)} alt={p.name} style={p.focus ? { objectPosition: p.focus } : undefined} className="aspect-[4/3] w-full bg-peach object-cover" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />
              </Link>
              <div className="p-2.5">
                <p className="line-clamp-2 font-serif text-[13px] leading-tight font-semibold text-espresso">{p.name}</p>
                <p className="mt-1 text-[11px] text-cocoa-70">from {formatPrice(fromPrice(p))}</p>
                <div className="mt-2 flex gap-1.5">
                  <button onClick={() => onAdd(p)} className="flex flex-1 items-center justify-center gap-1 rounded-full bg-cocoa py-1.5 text-[10px] font-semibold tracking-wide text-ivory uppercase hover:bg-espresso">
                    <ShoppingBag size={11} /> Add
                  </button>
                  <Link to={`/product/${p.slug}`} onClick={onNavigate} aria-label={`View ${p.name}`} className="grid h-7 w-7 place-items-center rounded-full ring-1 ring-cocoa/30 hover:bg-peach">
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {m.links?.length > 0 && (
        <div className="flex flex-wrap gap-2 pl-11">
          {m.links.map((l) =>
            l.href ? (
              <a
                key={l.href + l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold text-white ${l.kind === 'whatsapp' ? 'bg-[#25D366]' : 'bg-[linear-gradient(90deg,#F58529,#DD2A7B_50%,#8134AF)]'}`}
              >
                {l.kind === 'whatsapp' ? <WhatsApp width={14} height={14} /> : <Instagram width={14} height={14} />} {l.label}
              </a>
            ) : (
              <Link key={l.to + l.label} to={l.to} onClick={onNavigate} className="inline-flex items-center gap-1 rounded-full bg-peach px-3 py-1.5 text-[12px] font-medium text-cocoa ring-1 ring-gold/30 hover:bg-cocoa hover:text-ivory">
                {l.label} <ArrowUpRight size={12} />
              </Link>
            ),
          )}
        </div>
      )}

      {last && m.chips?.length > 0 && (
        <div className="flex flex-wrap gap-2 pl-11">
          {m.chips.map((c, i) => (
            <motion.button
              key={c}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => onChip(c)}
              className="rounded-full border border-gold/50 bg-white px-3 py-1.5 text-[12px] text-espresso transition-colors hover:border-cocoa hover:bg-cocoa hover:text-ivory"
            >
              {c}
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  )
}
