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

/**
 * Checkout: the whole order as a ready-to-send WhatsApp message to the shop.
 * There is no payment gateway yet, so orders are placed by sending this message;
 * the team confirms availability and shares payment details in the chat.
 */
export function whatsappCheckoutLink({ id, lines, subtotal, shipping, total, form, addrType, gift, paymentLabel }) {
  const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`
  const items = lines
    .map((l, i) => {
      const pack = l.packaging && l.packaging.price ? `, ${l.packaging.name}` : ''
      return `${i + 1}. ${l.product.name} — ${l.variant.label}${pack} × ${l.qty} = ${inr(l.total)}`
    })
    .join('\n')
  const address = [form.address, form.apartment, form.city, `${form.state} - ${form.pin}`].filter(Boolean).join(', ')
  const text = [
    `Hi The Palm Story! I'd like to place this order (${id}):`,
    '',
    items,
    '',
    `Subtotal: ${inr(subtotal)}`,
    `Shipping: ${shipping ? inr(shipping) : 'Free'}`,
    `Total: ${inr(total)}`,
    `Payment: ${paymentLabel}`,
    '',
    `Name: ${form.firstName} ${form.lastName}`.trim(),
    `Phone: ${form.phone}`,
    `Email: ${form.email}`,
    `Deliver to (${addrType}): ${address}`,
    gift ? `Gift: yes${form.note ? ` — note: "${form.note}"` : ''}` : form.note ? `Note: ${form.note}` : '',
  ]
    .filter((line, i, all) => line !== '' || (all[i - 1] !== '' && i > 0))
    .join('\n')
    .trim()
  return `${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`
}
