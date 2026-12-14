import type { MessageKey } from '@/i18n/t';

export const RESUME_URL = '/Foysal-Ahmmed-Limon-Resume.pdf';

export const KANCHENJUNGA_HEIGHT = 8586;

export type SectionId =
  'home' | 'about' | 'experience' | 'work' | 'skills' | 'contact';

export interface NavLink {
  id: SectionId;
  label: MessageKey;
}

export const navLinks: readonly NavLink[] = [
  {
    id: 'about',
    label: 'nav.about',
  },
  {
    id: 'experience',
    label: 'nav.experience',
  },
  {
    id: 'work',
    label: 'nav.work',
  },
  {
    id: 'skills',
    label: 'nav.skills',
  },
  {
    id: 'contact',
    label: 'nav.contact',
  },
];

export const sectionIds: readonly SectionId[] = [
  'home',
  ...navLinks.map((link) => link.id),
];

export interface SocialLink {
  id: string;
  label: MessageKey;
  href: string;
}

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'footer.github',
    href: 'https://github.com/ifoysalahmmed',
  },
  {
    id: 'linkedin',
    label: 'footer.linkedin',
    href: 'https://www.linkedin.com/in/ifoysalahmmed/',
  },
];

export interface ContactLink {
  id: 'email' | 'whatsapp' | 'phone';
  label: MessageKey;
  value: string;
  href: string;
  external: boolean;
}

export const contactLinks: readonly ContactLink[] = [
  {
    id: 'email',
    label: 'contact.email',
    value: 'ifoysalahmmed@gmail.com',
    href: 'mailto:ifoysalahmmed@gmail.com',
    external: false,
  },
  {
    id: 'whatsapp',
    label: 'contact.whatsapp',
    value: '+880 1575-094413',
    href: 'https://wa.me/8801575094413',
    external: true,
  },
  {
    id: 'phone',
    label: 'contact.phone',
    value: '+880 1575-094413',
    href: 'tel:+8801575094413',
    external: false,
  },
];
