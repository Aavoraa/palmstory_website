/* Minimal social icons, outline style to match Lucide */
const base = {
  width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
}

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
export const Facebook = (p) => (
  <svg {...base} {...p}>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </svg>
)
export const Youtube = (p) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor" />
  </svg>
)
export const WhatsApp = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.5.3-1.2.4-2 .2-2.3-.6-4.6-2.9-5.2-5.2-.2-.8-.1-1.5.2-2z" fill="currentColor" stroke="none" />
  </svg>
)
export const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, youtube: Youtube, whatsapp: WhatsApp }
