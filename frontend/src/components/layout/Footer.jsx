import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SOCIAL, CONTACT } from '../../data/site'
import { SOCIAL_ICONS } from '../ui/Icons'

// four link columns, then the "always here to help" card (layout follows the reference footer)
const COLS = [
  {
    title: 'Shop',
    links: [
      ['Shop All', '/shop'],
      ['Special Offers', '/offers'],
      ['Karupatti Sweets', '/collections/sweets'],
      ['Palm Jaggery Cakes', '/collections/cakes'],
      ['Heritage Savories', '/collections/savories'],
      ['Gift Boxes', '/gifting'],
    ],
  },
  {
    title: 'Quick Links',
    links: [
      ['About Us', '/about'],
      ['Our Story', '/our-story'],
      ['Contact Us', '/contact'],
      ['Custom Gifting', '/gifting'],
      ['My Account', '/account'],
    ],
  },
  {
    title: 'Bulk & Corporate',
    links: [
      ['Bulk Sweets & Savories', '/contact?topic=bulk-sweets'],
      ['Bulk Karupatti', '/contact?topic=bulk-karupatti'],
      ['Corporate Gifting', '/corporate-gifting'],
      ['Wedding Return Gifts', '/contact?topic=bulk-sweets'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Terms of Service', '/help/terms'],
      ['Privacy Policy', '/help/privacy'],
      ['Shipping Policy', '/help/shipping'],
      ['Return, Refund and Cancellation Policy', '/help/returns'],
      ['FAQs', '/help/faqs'],
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="relative overflow-hidden bg-cocoa text-ivory">
      {/* faint palm watermark */}
      <img src="/images/logo/mark-light.png" alt="" aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 w-[420px] opacity-[0.05]" />

      {/* newsletter */}
      <div className="container-site relative grid gap-10 py-16 lg:grid-cols-2 lg:items-end lg:py-20">
        <div>
          <p className="eyebrow">The Palm Story Letters</p>
          <h2 className="display mt-4 text-4xl text-ivory sm:text-5xl">Be part of our<br />sweet story.</h2>
          <p className="mt-4 max-w-md text-sm text-beige/80">Festive launches, new recipes and stories from the palm groves — a few thoughtful letters a season.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (/\S+@\S+\.\S+/.test(email)) setDone(true)
          }}
          className="w-full"
        >
          {done ? (
            <p className="font-serif text-2xl text-gold-soft italic">Thank you — welcome to the story.</p>
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <label className="flex-1">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full border-b border-ivory/30 bg-transparent py-3.5 text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                />
              </label>
              <button className="btn btn-gold">Subscribe <ArrowRight size={14} strokeWidth={1.4} /></button>
            </div>
          )}
        </form>
      </div>

      <div className="container-site"><div className="h-px bg-gold/30" /></div>

      {/* links + help card */}
      <div className="container-site relative grid gap-12 py-16 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
        <div className="flex flex-col">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.title}>
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] text-gold-soft/80 uppercase">{c.title}</h3>
                <ul className="mt-5 space-y-3">
                  {c.links.map(([l, to]) => (
                    <li key={l}>
                      <Link to={to} className="text-[15px] leading-snug text-ivory/90 transition-colors hover:text-gold-soft">{l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* social */}
          <div className="mt-12 flex items-center gap-5 lg:mt-auto lg:pt-12">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-soft/80 uppercase">We’re social</p>
            <span className="h-7 w-px bg-ivory/25" aria-hidden />
            <ul className="flex items-center gap-3">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon]
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`The Palm Story on ${s.label} (opens in a new tab)`}
                      className="grid h-9 w-9 place-items-center rounded-lg bg-ivory text-cocoa transition-colors hover:bg-gold-soft"
                    >
                      <Icon width={18} height={18} strokeWidth={1.8} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* always here to help */}
        <div className="rounded-[28px] bg-ivory/[0.07] p-7 ring-1 ring-gold/20 sm:p-9">
          <h2 className="display text-[34px] leading-[1.1] text-gold-soft sm:text-[40px]">We’re always here to help you</h2>
          <div className="my-7 flex items-center gap-4" aria-hidden>
            <span className="h-px flex-1 bg-gold/35" />
            {/* four-petal motif */}
            <svg width="30" height="30" viewBox="0 0 30 30" className="shrink-0 text-gold-soft">
              <g fill="currentColor">
                <path d="M15 2c3 3.4 3 7.2 0 10.4C12 9.2 12 5.4 15 2z" />
                <path d="M15 28c-3-3.4-3-7.2 0-10.4 3 3.2 3 7 0 10.4z" />
                <path d="M2 15c3.4-3 7.2-3 10.4 0C9.2 18 5.4 18 2 15z" />
                <path d="M28 15c-3.4 3-7.2 3-10.4 0 3.2-3 7-3 10.4 0z" />
              </g>
              <circle cx="15" cy="15" r="1.8" fill="currentColor" />
            </svg>
            <span className="h-px w-10 bg-gold/35" />
          </div>
          {/* same type style as the Contact page: small gold eyebrow + serif value */}
          <p className="eyebrow !text-gold-soft/80">Email</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-1.5 inline-block font-serif text-xl break-all text-ivory hover:text-gold-soft sm:text-[22px]">{CONTACT.email}</a>
          <p className="eyebrow mt-6 !text-gold-soft/80">Phone / WhatsApp</p>
          <a href={CONTACT.phoneHref} className="mt-1.5 inline-block font-serif text-xl whitespace-nowrap text-ivory hover:text-gold-soft sm:text-[22px]">{CONTACT.phone}</a>
          <p className="mt-1.5 text-[13px] text-beige/70">Monday – Saturday, 10am – 7pm</p>
        </div>
      </div>

      <div className="relative border-t border-gold/20 bg-espresso/40">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-[11px] tracking-[0.14em] text-ivory/55 sm:flex-row">
          <Link to="/" aria-label="The Palm Story — home" className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
            <img src="/images/logo/logo-gold.png" alt="The Palm Story" width="520" height="497" className="w-14" loading="lazy" />
            <span>© {new Date().getFullYear()} The Palm Story. All rights reserved.</span>
          </Link>
          <p>Crafted with Karupatti in Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  )
}
