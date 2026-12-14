import { FaGithub, FaLinkedin } from 'react-icons/fa6';

import { socialLinks } from '@/data/site';
import { t } from '@/i18n/t';

const icons = {
  github: FaGithub,
  linkedin: FaLinkedin,
} as const;

export const Footer = () => (
  <footer className="border-t border-snow/5">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-mist sm:flex-row sm:items-center sm:justify-between md:px-8">
      <p>
        {t('footer.copyright', {
          year: String(new Date().getFullYear()),
        })}
      </p>
      <ul className="flex gap-6">
        {socialLinks.map((link) => {
          const Icon = icons[link.id as keyof typeof icons];

          return (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-snow"
              >
                <Icon aria-hidden="true" className="size-4" />
                {t(link.label)}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </footer>
);
