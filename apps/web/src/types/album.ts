import type { ImageItem } from './media'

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
