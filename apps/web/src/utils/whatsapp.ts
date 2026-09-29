/** Monta o link do WhatsApp (wa.me) com mensagem pré-preenchida. */
export function buildWhatsappUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '')
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${query}`
}
