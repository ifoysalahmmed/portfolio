import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
} from 'react-icons/fa6';

import { Section } from '@/components/Section';
import { contactLinks } from '@/data/site';
import { t } from '@/i18n/t';

const icons = {
  email: FaEnvelope,
  whatsapp: FaWhatsapp,
  phone: FaPhone,
} as const;

export const Contact = () => (
  <Section id="contact" title={t('contact.title')} intro={t('contact.intro')}>
    <ul className="border-t border-snow/10">
      {contactLinks.map((link) => {
        const Icon = icons[link.id];
        const Arrow = link.external ? FaArrowUpRightFromSquare : FaArrowRight;

        return (
          <li key={link.id} className="border-b border-snow/10">
            <a
              href={link.href}
              {...(link.external && {
                target: '_blank',
                rel: 'noreferrer',
              })}
              className="group flex items-center gap-4 py-6 sm:gap-6 md:py-8"
            >
              <Icon
                aria-hidden="true"
                className="size-5 shrink-0 text-glow sm:size-6"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-mist">{t(link.label)}</span>
                <span className="mt-1 block font-condensed text-2xl leading-tight break-words text-snow transition-colors duration-300 group-hover:text-glow sm:text-4xl lg:text-5xl">
                  {link.value}
                </span>
              </span>
              <Arrow
                aria-hidden="true"
                className="size-5 shrink-0 text-mist transition duration-300 ease-dawn group-hover:translate-x-1 group-hover:text-glow"
              />
              {link.external && (
                <span className="sr-only">{t('site.newTab')}</span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
    <p className="mt-10 flex items-center gap-3 text-mist">
      <FaLocationDot aria-hidden="true" className="size-4 shrink-0 text-glow" />
      {t('contact.location')}
      <span className="text-snow">{t('site.location')}</span>
    </p>
  </Section>
);
