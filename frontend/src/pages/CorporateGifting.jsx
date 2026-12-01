import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Check, Send, Phone } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { Unwrap, RevealTag, Collection, Occasions, Ritual } from '../components/gifting/GiftSections'
import { WhatsApp } from '../components/ui/Icons'
import { productsIn } from '../data/products'
import { CONTACT } from '../data/site'
import useDocumentTitle from '../hooks/useDocumentTitle'

/*
 * Corporate Gifting — same scroll-led structure as the Gifting page, with corporate content.
 *   1. Unwrap     a branded box unwraps as you scroll
 *   2. Collection corporate favourites glide sideways
 *   3. Occasions  corporate moments light up one at a time
 *   4. The process three steps joined by a self-drawing line
 *   5. Quote      centred invitation with the enquiry form
 */
const OCCASIONS = [
  { title: 'Festivals', text: 'Diwali and Pongal boxes for every client and employee, delivered on time.', img: '/images/products/festive-celebration-box.jpg' },
  { title: 'Clients', text: 'Thank-you hampers with your logo card and a handwritten note.', img: '/images/products/signature-hamper.jpg' },
  { title: 'Teams', text: 'Welcome kits, milestones and office celebrations, sweetened the traditional way.', img: '/images/products/petite-gift-tin.jpg' },
  { title: 'Events', text: 'Conference, launch and wedding return gifts in matching keepsake boxes.', img: '/images/products/heritage-sweet-tin.jpg' },
]

const STEPS = [
  ['01', 'Share your brief', 'Tell us the occasion, number of boxes, budget per box and the date you need them.'],
  ['02', 'Approve the design', 'We suggest the box and sweets and send a mock-up with your logo — tasting samples on request.'],
  ['03', 'Pack & deliver', 'Fresh batches are packed by hand and shipped to one office or every recipient across India.'],
]

export default function CorporateGifting() {
  useDocumentTitle('Corporate Gifting', 'Branded Karupatti sweet boxes for clients, teams and celebrations — volume pricing and pan-India delivery.')
  return (
    <>
      <Unwrap
        id="corp-h"
        Icon={Briefcase}
        eyebrow="The corporate gifting suite"
        lines={[['Gifts That Build', 'text-espresso'], ['Relationships.', 'italic text-gold']]}
        text="Handmade Karupatti sweets in keepsake boxes, branded with your logo and a personal note — for clients, teams and every celebration in between."
        image="/images/brand/gift-box.jpg"
        imageAlt="An open Palm Story gift box filled with handmade sweets"
        reveal={<RevealTag href="#enquire" kicker="Your logo on every box" title="Volume pricing from 25 boxes" value="Get a quote →" />}
      />
      <Collection
        eyebrow="Corporate favourites"
        title={<>Hampers for <span className="italic">every budget</span></>}
        note="Every box can carry your logo card — pick one, or we’ll build a custom assortment."
        items={productsIn('gifting')}
      />
      <Occasions eyebrow="For every corporate moment" items={OCCASIONS} />
      <Ritual label="How corporate orders work" eyebrow="The process" title={<>From brief <span className="italic">to doorstep</span></>} steps={STEPS} />
      <Quote />
    </>
  )
}

/* ───────── 5. Quote: centred invitation + enquiry form ───────── */
function waLink(f) {
  const lines = f
    ? [
        'Hi The Palm Story! Corporate gifting enquiry:',
        `Name: ${f.name}`,
        f.company && `Company: ${f.company}`,
        f.email && `Email: ${f.email}`,
        f.phone && `Phone: ${f.phone}`,
        `Boxes: ${f.qty}`,
        f.budget && `Budget per box: ${f.budget}`,
        f.date && `Needed by: ${f.date}`,
        f.notes && `Notes: ${f.notes}`,
      ]
    : ['Hi The Palm Story! I’d like a quote for corporate gifting.']
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
}

const QTY = ['25 – 50', '50 – 100', '100 – 250', '250 – 500', '500+']
const BUDGET = ['Under ₹500', '₹500 – ₹1,000', '₹1,000 – ₹2,000', '₹2,000+']

function Quote() {
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', qty: QTY[0], budget: BUDGET[1], date: '', notes: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))

  return (
    <section id="enquire" className="scroll-mt-24 py-20 text-center sm:py-28" aria-label="Request a corporate gifting quote">
      <div className="container-site">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-gold uppercase">Request a quote</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-[2.2rem] leading-tight font-semibold text-espresso sm:text-5xl lg:text-6xl">
            Tell us about your gifting — <span className="italic text-cocoa">we reply within a day.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-cocoa-70">Box options, a logo mock-up and pricing for your quantity. Prefer to talk? Call or WhatsApp us.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-white uppercase hover:brightness-95">
              <WhatsApp width={17} height={17} /> WhatsApp us
            </a>
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-cocoa uppercase ring-1 ring-cocoa/30 transition-colors hover:bg-cocoa hover:text-ivory">
              <Phone size={15} /> {CONTACT.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card relative mx-auto mt-12 max-w-2xl overflow-hidden p-6 text-left sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#3F6B2A] text-ivory"><Check size={26} /></span>
                  <h3 className="mt-5 font-serif text-3xl font-semibold text-espresso">Thank you, {f.name.split(' ')[0]}.</h3>
                  <p className="mx-auto mt-3 max-w-sm text-[14px] text-cocoa-70">For the fastest reply, send these details to our team on WhatsApp — it’s all filled in for you.</p>
                  <a href={waLink(f)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase hover:brightness-95">
                    <WhatsApp width={17} height={17} /> Send on WhatsApp
                  </a>
                  <button type="button" onClick={() => setSent(false)} className="mt-4 block w-full text-[12px] text-cocoa-70 underline underline-offset-2 hover:text-cocoa">Edit details</button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <Field label="Your name *"><input required value={f.name} onChange={set('name')} className="field" autoComplete="name" /></Field>
                  <Field label="Company"><input value={f.company} onChange={set('company')} className="field" autoComplete="organization" /></Field>
                  <Field label="Email *"><input required type="email" value={f.email} onChange={set('email')} className="field" autoComplete="email" /></Field>
                  <Field label="Phone"><input type="tel" value={f.phone} onChange={set('phone')} className="field" autoComplete="tel" /></Field>
                  <Field label="Number of boxes">
                    <select value={f.qty} onChange={set('qty')} className="field cursor-pointer">{QTY.map((q) => <option key={q}>{q}</option>)}</select>
                  </Field>
                  <Field label="Budget per box">
                    <select value={f.budget} onChange={set('budget')} className="field cursor-pointer">{BUDGET.map((q) => <option key={q}>{q}</option>)}</select>
                  </Field>
                  <Field label="Needed by" className="sm:col-span-2"><input type="date" value={f.date} onChange={set('date')} className="field" /></Field>
                  <Field label="Anything else? (occasion, logo, sweets you like)" className="sm:col-span-2">
                    <textarea rows={3} value={f.notes} onChange={set('notes')} className="field resize-none" />
                  </Field>
                  <motion.button whileTap={{ scale: 0.98 }} className="btn btn-primary rounded-full sm:col-span-2">
                    <Send size={14} /> Send enquiry
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="field-label">{label}</span>
      {children}
    </label>
  )
}
