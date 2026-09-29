export interface CallToAction {
  label: string
  href: string
}

export interface HeroIntroContent {
  eyebrow: string
  title: string
  description: string
  primaryCta: CallToAction
  secondaryCta: CallToAction
}
