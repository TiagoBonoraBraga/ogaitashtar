export type HomeCardIcon = 'disc' | 'camera' | 'mail'

export interface HomeCard {
  icon: HomeCardIcon
  title: string
  description: string
  link: string
  /** texto do link no rodapé do card (padrão: "Saiba mais") */
  linkLabel?: string
}

export interface HomeCardsSection {
  eyebrow: string
  title: string
}
