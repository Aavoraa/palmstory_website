/**
 * Site-wide content: hero slides, story chapters, navigation, footer.
 * Image paths point to /public/images — replace files to update photos.
 */

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
]

/** Offers that scroll across the top bar (keep them true — they show on every page) */
export const ANNOUNCEMENTS = [
  { text: 'Online Orders Only', to: '/' },
  { text: 'Christmas Bulk Orders Now Open', to: '/contact?topic=bulk-sweets' },
  { text: 'Pre-Book Your Palm Jaggery Plum Cakes Today!', to: '/product/karupatti-plum-cake' },
  { text: '100% pure Karupatti · no white sugar', to: '/our-story' },
  { text: 'Corporate gifting — your logo on every box', to: '/contact?topic=bulk-sweets' },
]
/** seconds for the offer bar to scroll one full set — lower is faster */
export const ANNOUNCEMENT_SPEED = 38

/**
 * Home hero banners (text is part of the artwork). Each slide links to its CTA.
 * Files: public/images/banners/hero-<name>.webp (+ -sm.webp for phones).
 */
export const HERO_BANNERS = [
  {
    // Christmas plum cake banner (designed landscape artwork)
    id: "christmas-plum-cake",
    image: "/images/banners/hero-christmas-plum-cake.webp?v=20261201",
    imageSm: "/images/banners/hero-christmas-plum-cake-sm.webp?v=20261201",
    alt: "Christmas corporate gifting — premium eggless Palm Jaggery Plum Cake. For bulk orders and pre-booking call 90039 81546. Pan India delivery.",
    to: "/product/karupatti-plum-cake",
    label: "Order the Palm Jaggery Plum Cake",
  },
  {
    id: "best-sellers",
    image: "/images/banners/hero-best-sellers.webp?v=20261201",
    imageSm: "/images/banners/hero-best-sellers-sm.webp?v=20261201",
    alt: "The Palm Story — Our best selling sweets. Traditional, natural, wholesome.",
    to: "/product/karupatti-mysore-pak",
    label: "Shop our best seller",
  },
  {
    id: "bulk-orders",
    image: "/images/banners/hero-bulk-orders.webp?v=20261201",
    imageSm: "/images/banners/hero-bulk-orders-sm.webp?v=20261201",
    alt: "Bulk orders for every occasion — corporate gifting, festive orders, events and institutional orders.",
    to: "/contact",
    label: "Place your bulk order",
  },
  {
    id: "gifting",
    image: "/images/banners/hero-gifting.webp?v=20261201",
    imageSm: "/images/banners/hero-gifting-sm.webp?v=20261201",
    alt: "Gifting collection — traditional sweets, thoughtful gifts for corporate, festive and special occasions.",
    to: "/gifting",
    label: "Explore the gifting collection",
  },
]

export const STORY = [
  {
    n: "01",
    notes: ["Palmyra palm","Fresh, unfermented sap","Gathered at dawn"],
    title: "The Palm",
    kicker: "Rooted in the red earth",
    text: "At dawn, skilled climbers step up the tall palmyra for its fresh, unfermented sap — a harvest that leads to natural sweetness.",
    tag: "The source",
    icon: "palm",
    image: "/images/journey/step-1.webp?v=20261201",
    art: { kind: "palm", tone: "ivory" },
  },
  {
    n: "02",
    notes: ["Wood-fire simmer","Stirred by hand","Set in moulds"],
    title: "The Karupatti",
    kicker: "Sap, fire and patience",
    text: "The sap is simmered over wood fire until it thickens, then set in moulds as Karupatti — the pure, unrefined palm jaggery.",
    tag: "The essence",
    icon: "diya",
    image: "/images/journey/step-2.webp?v=20261201",
    art: { kind: "jaggery", tone: "beige" },
  },
  {
    n: "03",
    notes: ["Family recipes","Measured by hand","Festival favourites"],
    title: "The Tradition",
    kicker: "Recipes passed down",
    text: "Our recipes come from family kitchens across Tamil Nadu — measured, mindful and perfected over generations of festivals.",
    tag: "The recipe",
    icon: "mortar",
    image: "/images/journey/step-3.webp?v=20261201",
    art: { kind: "pot", tone: "ivory" },
  },
  {
    n: "04",
    notes: ["Bronze uruli","Pure ghee","Small batches"],
    title: "The Art of Making",
    kicker: "By hand, in small batches",
    text: "Grandmas’ time-tested methods, a touch of patience and the right ingredients come together to create unforgettable sweets.",
    tag: "The craft",
    icon: "chef",
    image: "/images/journey/step-4.webp?v=20261201",
    art: { kind: "halwa", tone: "beige" },
  },
  {
    n: "05",
    notes: ["Premium packing","Heritage sweets","Gifting ready"],
    title: "The Sweet Story",
    kicker: "From our hands to yours",
    text: "Finished sweets are packed with care, carrying the richness of our heritage to your celebrations, homes and special moments.",
    tag: "To your plate",
    icon: "gift",
    image: "/images/journey/step-5.webp?v=20261201",
    art: { kind: "tin", tone: "cocoa" },
  },
]

export const CRAFT = [
  { time: '01 · 05:00 AM', title: 'The Morning Nectar Tap', text: 'Fresh palm sap is drawn before dawn in earthen pots, then carried to the fire before the day warms.', image: '/images/brand/craft-1.webp?v=20261201', art: { kind: 'palm', tone: 'cocoa' } },
  { time: '02 · 08:30 AM', title: 'The Bronze Uruli Simmer', text: 'Steady stirring in heavy bell-metal urulis over wood embers, reducing the syrup to a single-thread consistency.', image: '/images/brand/craft-2.webp?v=20261201', art: { kind: 'pot', tone: 'beige' } },
  { time: '03 · 11:15 AM', title: 'The Master’s Ghee Pour', text: 'At just the right moment, hot ghee is folded in — the step that gives each sweet its crumb and gloss.', image: '/images/brand/craft-3.webp?v=20261201', art: { kind: 'halwa', tone: 'ivory' } },
]

export const BRAND_VIDEO = { src: '/videos/brand-intro.mp4' }

/** Customer contact number (calls and WhatsApp) — change it here and it updates everywhere */
export const CONTACT = {
  phone: '+91 90039 81546',
  phoneHref: 'tel:+919003981546',
  whatsappHref: 'https://wa.me/919003981546',
  email: 'care@thepalmstory.com',
}

export const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/_thepalmstory_/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/p/1JP1SMAgb1/', icon: 'facebook' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCZqdT2-5F8XUar4ZpJTU3AA', icon: 'youtube' },
]

export const FREE_SHIPPING_THRESHOLD = 1499
export const SHIPPING_FEE = 80
/** Promo codes (code → discount, e.g. { PALM10: 0.1 }). None are running; the promo box is removed from bag, cart and checkout. */
export const PROMO_CODES = {}
