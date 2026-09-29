import type { StaticImageData } from 'next/image'

export interface HomeCard {
  image: StaticImageData
  title: string
  description: string
  link: string
}
