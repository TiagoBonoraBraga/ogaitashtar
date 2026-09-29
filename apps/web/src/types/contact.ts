import type { ImageItem } from './media'

export interface ContactInfoData {
  /** número no formato internacional, só dígitos: 55 + DDD + número */
  whatsappNumber: string
  /** mensagem que já chega escrita no WhatsApp */
  whatsappMessage: string
  phoneDisplay: string
  email: string
  location: string
}

export interface ContactSection {
  /** sua foto, ao lado do bloco de contato */
  photo: ImageItem
  eyebrow: string
  title: string
  description: string
  ctaTitle: string
  ctaText: string
  ctaLabel: string
}
