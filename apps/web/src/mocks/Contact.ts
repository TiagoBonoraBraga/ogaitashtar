import type { ContactInfoData, ContactSection } from '@/types/contact'

export const contact: ContactInfoData = {
  whatsappNumber: '5541988082384',
  whatsappMessage: 'Olá, Ogait! Vim pelo site e queria conversar.',
  phoneDisplay: '(41) 98808-2384',
  email: 'ogait.desenvolvedor.jr@gmail.com',
  location: 'Curitiba - PR, Brasil',
}

export const contactSection: ContactSection = {
  photo: { src: '/images/palcoRebellion.jpg', alt: 'Ogait Ashtar tocando guitarra no palco' },
  eyebrow: 'Contato',
  title: 'Vamos conversar',
  description: 'Shows, parcerias, aulas ou só um papo sobre música. O jeito mais rápido de falar comigo é pelo WhatsApp.',
  ctaTitle: 'Me chama no WhatsApp',
  ctaText: 'Respondo por lá o mais rápido possível. A mensagem já vai escrita, é só enviar.',
  ctaLabel: 'Chamar no WhatsApp',
}
