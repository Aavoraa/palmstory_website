import { CONTACT, SOCIAL } from '../data/site'

/**
 * Quick-order links Karu recommends: WhatsApp (with a ready-to-send message)
 * and an Instagram DM. Keep the wording friendly — it is what the customer sends.
 */
export const INSTAGRAM_URL = SOCIAL.find((s) => s.icon === 'instagram')?.href || 'https://instagram.com/'

export function whatsappOrderLink(productName) {
  const text = productName
    ? `Hi The Palm Story! I'd like to order ${productName}. Could you help me with sizes, price and delivery?`
    : `Hi The Palm Story! I'd like to place an order. Could you help me?`
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`
}
