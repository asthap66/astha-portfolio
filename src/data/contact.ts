import { assets } from './assets'

export type ContactLink = { label: string; href?: string }

export const contactLinks: ContactLink[] = [
  { label: 'Email', href: 'mailto:patelastha66@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/astha-p' },
  { label: 'GitHub', href: 'https://github.com/asthap66' },
  { label: 'Résumé', href: assets.resumes.embeddedSoftware },
]
