import type { GalleryCategory, GalleryPhoto } from '@/types/gallery'

export const gallerySection = {
  eyebrow: 'Galeria',
  title: 'Fotos',
  description: 'No palco com as bandas, nos patins pela cidade e nas trilhas. Clique numa foto para ver em tela cheia.',
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'shows', label: 'Shows' },
  { id: 'patins', label: 'Patins' },
  { id: 'trilhas', label: 'Trilhas' },
]

// Para adicionar uma foto: coloque o arquivo em public/images e acrescente um objeto aqui.
// A ordem da lista é a ordem do mosaico.
export const galleryPhotos: GalleryPhoto[] = [
  { src: '/images/guitaRebellion.jpg', alt: 'Ogait Ashtar cantando e tocando guitarra no palco do Rebellion Festival 2018', category: 'shows', caption: 'Rebellion Festival 2018' },
  { src: '/images/streetAtletico.jpg', alt: 'Ogait Ashtar de patins inline deslizando num corrimão curvo', category: 'patins', caption: 'Grind no corrimão' },
  { src: '/images/morro.jpg', alt: 'Silhueta ao nascer do sol acima das nuvens, com uma barraca ao lado', category: 'trilhas', caption: 'Nascer do sol acima das nuvens', aspect: 'portrait' },
  { src: '/images/eupedrera.jpg', alt: 'Ogait Ashtar de camiseta da Alma Negra tocando guitarra em show ao ar livre', category: 'shows', caption: 'Show com a Alma Negra' },
  { src: '/images/trilhasLagoinha.jpg', alt: 'Ogait Ashtar de braços abertos numa pedra sobre a praia da Lagoinha do Leste', category: 'trilhas', caption: 'Lagoinha do Leste' },
  { src: '/images/tiagoBass.jpg', alt: 'Ogait Ashtar tocando baixo vermelho no palco do Rebellion Festival', category: 'shows', caption: 'Baixo no Rebellion', aspect: 'portrait' },
  { src: '/images/paranagua.jpg', alt: 'Ogait Ashtar de patins inline na borda de uma pista de skate', category: 'patins', caption: 'Pista em Paranaguá' },
  { src: '/images/guitaKiss.jpg', alt: 'Ogait Ashtar tocando guitarra com a banda no QG Bar, em Araucária', category: 'shows', caption: 'QG Bar, Araucária' },
  { src: '/images/casa.jpg', alt: 'Céu ao anoitecer com lua crescente e estrelas sobre a silhueta das árvores', category: 'trilhas', caption: 'Lua e estrelas no fim de tarde', aspect: 'portrait' },
  { src: '/images/29.jpg', alt: 'Ogait Ashtar de patins inline agachado na borda de um bowl', category: 'patins', caption: 'Bowl de patins' },
  { src: '/images/bocaGuitar.jpg', alt: 'Ogait Ashtar tocando guitarra, foto em preto e branco no palco', category: 'shows', caption: 'Rebellion 2018, em preto e branco', aspect: 'square' },
  { src: '/images/guitaespada.jpg', alt: 'Ogait Ashtar apontando a guitarra para a câmera em fundo branco', category: 'shows', caption: 'Retrato de estúdio' },
]
