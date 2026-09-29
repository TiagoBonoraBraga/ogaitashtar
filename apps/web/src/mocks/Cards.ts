import type { HomeCard, HomeCardsSection } from '@/types/card'

export const homeCardsSection: HomeCardsSection = {
  eyebrow: 'Explore',
  title: 'Por onde começar',
}

export const cards: HomeCard[] = [
  {
    icon: 'disc',
    title: 'Conheça minha discografia',
    description: 'Acompanhe todos os lançamentos da minha carreira, da psicodelia ao heavy metal.',
    link: '/productions',
    linkLabel: 'Ver discografia',
  },
  {
    icon: 'camera',
    title: 'Galeria de fotos',
    description: 'Conheça as atividades musicais e esportivas que desenvolvo, no palco e na rua.',
    link: '/gallery',
    linkLabel: 'Ver fotos',
  },
  {
    icon: 'mail',
    title: 'Entre em contato',
    description: 'Deixe uma mensagem para shows, parcerias ou só para bater um papo.',
    link: '/contact',
    linkLabel: 'Falar comigo',
  },
]
