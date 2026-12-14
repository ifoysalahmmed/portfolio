import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { About } from '@/features/about/About';
import { Contact } from '@/features/contact/Contact';
import { Experience } from '@/features/experience/Experience';
import { Hero } from '@/features/hero/Hero';
import { Skills } from '@/features/skills/Skills';
import { Work } from '@/features/work/Work';
import { t } from '@/i18n/t';

export const App = () => (
  <>
    <a
      href="#main"
      className="sr-only z-[60] rounded-full bg-glow px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t('site.skip')}
    </a>
    <Header />
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
);
