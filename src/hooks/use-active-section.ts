import { useEffect, useState } from 'react';

import type { SectionId } from '@/data/site';

export const useActiveSection = (ids: readonly SectionId[]): SectionId => {
  const [active, setActive] = useState<SectionId>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);

        if (visible) {
          setActive(visible.target.id as SectionId);
        }
      },
      {
        rootMargin: '-45% 0px -50% 0px',
      },
    );

    for (const id of ids) {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [ids]);

  return active;
};
