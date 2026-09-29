import type { HeroIntroContent } from '@/types/hero'
import type { ImageItem } from '@/types/media'

// Texto de apresentação da home. Ajuste livremente: é só conteúdo.
export const heroIntro: HeroIntroContent = {
  eyebrow: 'Guitarrista · Curitiba - PR',
  title: 'Ogait Ashtar',
  description:
    'Stoner, psicodelia e heavy metal direto do astral. Guitarrista das bandas Alma Negra, Tripanossoma, Sem Futuro e Ferida Aberta, e do álbum solo instrumental O Inverso das Coisas.',
  primaryCta: { label: 'Discografia', href: '/productions' },
  secondaryCta: { label: 'Contato', href: '/contact' },
}

// Slides do carrossel (fotos 1400x600). Os textos alternativos são descrições
// aproximadas pelo nome do arquivo: revise conforme o conteúdo real das fotos.
export const heroSlides: ImageItem[] = [
  { src: '/images/kiss1400x600.jpg', alt: 'Ogait Ashtar em show no palco' },
  { src: '/images/rollerTrue1400x600.jpg', alt: 'Ogait Ashtar de patins inline na rua' },
  { src: '/images/eupedrera1400x600.jpg', alt: 'Ogait Ashtar na Pedreira Paulo Leminski' },
  { src: '/images/trilhasLagoinha1400x600.jpg', alt: 'Trilha na Lagoinha' },
]

// Faixa de fotos abaixo do carrossel (fotos 960x638).
export const heroGallery: ImageItem[] = [
  { src: '/images/bass960x638.jpg', alt: 'Ogait Ashtar tocando baixo' },
  { src: '/images/guitaespada960x638.jpg', alt: 'Guitarra em forma de espada' },
  { src: '/images/palcoRebellion960x638.jpg', alt: 'Palco do Rebellion' },
  { src: '/images/tendaGuita960x638.jpg', alt: 'Guitarra sob a tenda' },
  { src: '/images/guitaRebellion.jpg', alt: 'Guitarra no Rebellion' },
]
