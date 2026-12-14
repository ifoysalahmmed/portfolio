import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';

import { navLinks, RESUME_URL, sectionIds } from '@/data/site';
import { useActiveSection } from '@/hooks/use-active-section';
import { useScrolled } from '@/hooks/use-scrolled';
import { t } from '@/i18n/t';

export const Header = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled(24);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? 'border-b border-snow/5 bg-ink/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#home"
          onClick={close}
          className="font-condensed text-2xl text-snow"
          aria-label={t('site.name')}
        >
          {t('site.shortName')}
        </a>

        <nav aria-label={t('nav.label')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const current = active === link.id;

              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={current ? 'location' : undefined}
                    className={`relative block px-3 py-2 transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-glow after:transition-transform after:duration-300 ${
                      current
                        ? 'text-snow after:scale-x-100'
                        : 'text-mist after:scale-x-0 hover:text-snow'
                    }`}
                  >
                    {t(link.label)}
                  </a>
                </li>
              );
            })}
            <li className="ml-3">
              <a
                href={RESUME_URL}
                download
                className="block rounded-full px-4 py-2 text-snow ring-1 ring-mist/40 transition-colors ring-inset hover:bg-snow/10"
              >
                {t('nav.resume')}
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 flex items-center gap-2 rounded-full px-3 py-2 text-snow md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            setOpen((value) => !value);
          }}
        >
          {open ? (
            <FaXmark aria-hidden="true" className="size-5" />
          ) : (
            <FaBars aria-hidden="true" className="size-5" />
          )}
          {open ? t('nav.closeMenu') : t('nav.openMenu')}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t('nav.label')}
            className="overflow-hidden border-t border-snow/5 md:hidden"
            initial={{
              height: 0,
            }}
            animate={{
              height: 'auto',
            }}
            exit={{
              height: 0,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ul className="flex flex-col px-5 pt-2 pb-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={close}
                    aria-current={active === link.id ? 'location' : undefined}
                    className={`block py-3 font-condensed text-4xl ${
                      active === link.id ? 'text-glow' : 'text-snow'
                    }`}
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <a
                  href={RESUME_URL}
                  download
                  onClick={close}
                  className="inline-block rounded-full px-5 py-2.5 text-snow ring-1 ring-mist/40 ring-inset"
                >
                  {t('hero.resume')}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
