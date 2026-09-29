import type { AlbumRelease } from '@/types/album'

// Lançamento em destaque na home e no topo da discografia.
export const soloAlbum: AlbumRelease = {
  eyebrow: 'Álbum solo instrumental · Lançamento',
  title: 'O Inverso das Coisas',
  artist: 'Ogait Ashtar',
  description:
    'Álbum solo instrumental do guitarrista curitibano Ogait Ashtar, trazendo ritmos direto do astral para os seus ouvidos.',
  tags: ['Instrumental', 'Stoner', 'Psicodelia'],
  // arte completa (sem o degradê branco); a versão vermelha está em /images/capaOgait.jpg
  cover: { src: '/miracaobanner.jpg', alt: 'Arte do álbum O Inverso das Coisas' },
  detailsHref: '/ogaitashtar',
  // preencha as URLs para exibir os botões de streaming
  streaming: [
    { platform: 'spotify', href: '' },
    { platform: 'youtube', href: '' },
  ],
}
