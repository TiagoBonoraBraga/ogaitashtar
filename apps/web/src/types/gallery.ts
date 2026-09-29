import type { ImageItem } from './media'

export type GalleryCategoryId = 'shows' | 'patins' | 'trilhas'

export interface GalleryCategory {
  id: GalleryCategoryId
  label: string
}

/** proporção do tile no mosaico; retratos "com tarja" no arquivo horizontal usam 'portrait' para o corte esconder as tarjas */
export type PhotoAspect = 'landscape' | 'portrait' | 'square'

export interface GalleryPhoto extends ImageItem {
  category: GalleryCategoryId
  /** legenda curta mostrada no hover e no lightbox */
  caption: string
  /** padrão: 'landscape' */
  aspect?: PhotoAspect
}
