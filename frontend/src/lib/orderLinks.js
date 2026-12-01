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

/** Bulk-order enquiry for one product (used by the WhatsApp button on every product card). */
export function whatsappBulkLink(productName) {
  const text = `Hi The Palm Story! I'd like to place a bulk order for ${productName}. Could you share bulk pricing, quantities and delivery details?`
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`
}
