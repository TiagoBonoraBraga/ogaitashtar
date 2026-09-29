import type { Band } from '@/types/band'

/*
 * Catálogo de bandas da página /productions.
 *
 * Para adicionar uma banda, copie o modelo abaixo para dentro de `bands`:
 *
 * {
 *   slug: 'nome-da-banda',                 // único, vira a âncora #nome-da-banda
 *   name: 'Nome da Banda',
 *   logo: { src: '/images/logoBanda.png', alt: 'Logo da Banda' },
 *   genres: ['Stoner', 'Psicodelia'],
 *   description: 'Bio curta da banda.',
 *   lineup: [{ role: 'Guitarra', name: 'Ogait Ashtar' }],
 *   links: { instagram: 'https://...', youtube: 'https://...' },   // só as que existem
 *   albums: [
 *     {
 *       id: 'nome-do-album',
 *       title: 'Nome do Álbum',
 *       year: 2025,
 *       cover: { src: '/images/capaAlbum.jpg', alt: 'Capa do álbum Nome do Álbum' },
 *       description: 'Como e quando foi gravado.',
 *       tracks: ['Faixa 1', 'Faixa 2'],
 *       embeds: [{ label: 'Álbum completo', url: 'https://www.youtube.com/embed/ID' }],
 *       spotify: 'https://open.spotify.com/album/ID',
 *     },
 *   ],
 * }
 */
export const bands: Band[] = [
  {
    slug: 'alma-negra',
    name: 'Alma Negra',
    logo: { src: '/images/logoAlma.png', alt: 'Logo da banda Alma Negra' },
    genres: ['Heavy Metal'],
    description:
      'Banda de heavy metal de Curitiba formada por Ogait Ashtar, Evil Leire e Agenor Nicolodi. Três álbuns lançados desde 2016, gravados no Kafofo Studio, entre riffs pesados e letras sobre sombras, perdição e madrugadas insanas.',
    lineup: [
      { role: 'Guitarra e backing vocals', name: 'Ogait Ashtar' },
      { role: 'Baixo e voz', name: 'Evil Leire' },
      { role: 'Bateria', name: 'Agenor Nicolodi' },
    ],
    links: {
      facebook: 'https://www.facebook.com/BandaAlmaNegraHeavy',
      instagram: 'https://www.instagram.com/almanegraheavy/',
      youtube: 'https://www.youtube.com/@almanegraheavy6811',
    },
    albums: [
      {
        id: 'alma-negra',
        title: 'Alma Negra',
        year: 2016,
        cover: { src: '/images/logoAlmaCd1.jpg', alt: 'Capa do álbum Alma Negra' },
        description:
          'Álbum composto entre 2012 e 2015 e lançado em 2016. Captado pelo Kafofo Studio (Curitiba - PR), mixado e masterizado por Maycon, do Avante Garden Studio.',
        tracks: [
          'Gamera (você só)',
          'Verdades Controvérsias',
          'Chapéu de Ouro',
          'Suspeita de Solidão',
          'Interlúdio',
          'Alma Negra',
          'Trem da Perdição',
          'Três Motivos',
          'Malcriado',
          'Madrugada Insana',
        ],
        embeds: [
          { label: 'Álbum completo', url: 'https://www.youtube.com/embed/Ftk3dcdpoME' },
          { label: 'Clipe', url: 'https://www.youtube.com/embed/BC62l9582Pc' },
        ],
        spotify: 'https://open.spotify.com/album/3uYeWSHk1ci3H96OhAb9Dw',
      },
      {
        id: 'segunda-feira',
        title: 'Segunda-Feira',
        year: 2020,
        cover: { src: '/images/capaSegundaFeira.jpg', alt: 'Capa do álbum Segunda-Feira' },
        description:
          'Álbum composto entre 2016 e 2019 e lançado no início de 2020. Captado pelo Kafofo Studio (Curitiba - PR), mixado e masterizado por Noberto Pie, do Tó Studio.',
        tracks: [
          'Alvorada',
          'Mundo das Sombras',
          'O Sábio e o Tolo',
          'O quê te Persegue?',
          'Sorte ou Revés',
          'Domínio Perdido',
          'Prato Frio',
          'Antes do Amanhecer',
        ],
        embeds: [
          { label: 'Álbum completo', url: 'https://www.youtube.com/embed/guqq4Zov_cc' },
          { label: 'Clipe', url: 'https://www.youtube.com/embed/C_lLaxjkVOY' },
        ],
        spotify: 'https://open.spotify.com/album/7uB2gEkYQKPn4ST2Y16NPR',
      },
      {
        id: 'ourobouros',
        title: 'Ourobouros',
        year: 2024,
        cover: { src: '/images/capaourobouros.jpg', alt: 'Capa do álbum Ourobouros' },
        description:
          'Álbum composto entre 2019 e 2021 e lançado no início de 2024, atrasado pela pandemia. Bateria captada no Mario Tenda Studio e cordas e voz no Kafofo Bunker (Curitiba - PR); mixado e masterizado por Ogait Ashtar e revisado por Allisson Fiorela, do Funds House Studio.',
        tracks: [
          'Escuridão',
          'Nem Comigo Mesmo',
          'Jornada',
          'Lucy e Fer',
          'Fonte de Energia',
          'NHAKIMBO - Guardião do Tempo',
          'Gente Escrota',
          'Fardos da Vida',
          'Labirinto',
          'Esturjão',
        ],
        // TODO: no mock antigo os players e o link do Spotify deste álbum eram cópias dos álbuns anteriores.
        embeds: [],
      },
    ],
  },
  {
    slug: 'tripanossoma',
    name: 'Tripanossoma',
    logo: { src: '/images/logoTripanossoma.jpeg', alt: 'Logo da banda Tripanossoma' },
    genres: [],
    // TODO: escrever a bio, gêneros, formação, redes e álbuns.
    description: 'Banda curitibana com Ogait Ashtar na guitarra. Bio, formação e discografia em breve.',
    lineup: [{ role: 'Guitarra', name: 'Ogait Ashtar' }],
    links: {},
    albums: [],
  },
  {
    slug: 'sem-futuro',
    name: 'Sem Futuro',
    logo: { src: '/images/sflogo.jpg', alt: 'Logo da banda Sem Futuro' },
    genres: [],
    // TODO: escrever a bio, gêneros, formação, redes e álbuns.
    description: 'Banda curitibana com Ogait Ashtar na guitarra. Bio, formação e discografia em breve.',
    lineup: [{ role: 'Guitarra', name: 'Ogait Ashtar' }],
    links: {},
    albums: [],
  },
  {
    slug: 'ferida-aberta',
    name: 'Ferida Aberta',
    logo: { src: '/images/logoFerida.jpeg', alt: 'Logo da banda Ferida Aberta' },
    genres: [],
    // TODO: escrever a bio, gêneros, formação, redes e álbuns.
    description: 'Banda curitibana com Ogait Ashtar na guitarra. Bio, formação e discografia em breve.',
    lineup: [{ role: 'Guitarra', name: 'Ogait Ashtar' }],
    links: {},
    albums: [],
  },
]

export const bandsSection = {
  eyebrow: 'Discografia',
  title: 'Bandas e álbuns',
  description:
    'Da psicodelia ao heavy metal: as bandas em que Ogait Ashtar toca e tudo o que já foi lançado. Clique numa capa para ver as faixas e ouvir.',
}
