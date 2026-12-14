import type { ReactNode } from 'react';

import type { SectionId } from '@/data/site';

interface SectionProps {
  id: SectionId;
  title: string;
  intro: string;
  children: ReactNode;
}

export const Section = ({ id, title, intro, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-8"
  >
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-28">
        <h2
          id={`${id}-title`}
          className="font-condensed text-5xl leading-none text-snow md:text-7xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-xs text-mist">{intro}</p>
      </div>
    </div>
    <div className="lg:col-span-8">{children}</div>
  </section>
);
