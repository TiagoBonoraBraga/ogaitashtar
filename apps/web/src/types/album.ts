import type { ImageItem } from './media'

export interface SocialLinks {
  urlMediaFace: string
  urlMediaYoutube: string
  urlMediaInstagram: string
  urlMediaSpotify: string
  linkFace: string
  linkYoutube: string
  linkInstagram: string
  linkSpotify: string
}

export interface Album extends SocialLinks {
  logo: string
  image1: string
  alt1: string
  title_band: string
  name_band: string
  name_album: string
  year: string
  description: string
  frame1: string
  frame2: string
  title: string
  title2: string
  guita: string
  bass: string
  drums: string
  nameMusic1: string
  nameMusic2: string
  nameMusic3: string
  nameMusic4: string
  nameMusic5: string
  nameMusic6: string
  nameMusic7: string
  nameMusic8: string
  nameMusic9: string
  nameMusic10: string
}

export type StreamingPlatform = 'spotify' | 'youtube'

export interface StreamingLink {
  platform: StreamingPlatform
  /** deixe vazio para ocultar o botão */
  href: string
}

/** Lançamento em destaque (álbum solo) */
export interface AlbumRelease {
  eyebrow: string
  title: string
  artist: string
  description: string
  tags: string[]
  cover: ImageItem
  /** página interna com mais detalhes do álbum */
  detailsHref: string
  streaming: StreamingLink[]
}
