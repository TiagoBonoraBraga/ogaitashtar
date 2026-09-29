import type { ImageItem } from './media'

/** Redes da banda; deixe de fora as que não existem */
export interface BandLinks {
  facebook?: string
  instagram?: string
  youtube?: string
  spotify?: string
}

export interface Musician {
  /** ex.: "Guitarra", "Baixo e voz", "Bateria" */
  role: string
  name: string
}

/** Player incorporado (URL de embed do YouTube) */
export interface AlbumEmbed {
  /** ex.: "Álbum completo", "Clipe" */
  label: string
  url: string
}

export interface BandAlbum {
  /** identificador único dentro da banda, ex.: "segunda-feira" */
  id: string
  title: string
  year: number
  cover: ImageItem
  description: string
  /** faixas em ordem, só o nome */
  tracks: string[]
  embeds: AlbumEmbed[]
  /** link do álbum no Spotify */
  spotify?: string
}

export interface Band {
  /** identificador único, usado como âncora (#alma-negra) */
  slug: string
  name: string
  logo: ImageItem
  genres: string[]
  description: string
  lineup: Musician[]
  links: BandLinks
  /** vazio = a página mostra "álbuns em breve" */
  albums: BandAlbum[]
}
