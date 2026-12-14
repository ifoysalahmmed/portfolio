import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useRef } from 'react';

import { TechList } from '@/components/TechList';
import type { Job } from '@/data/experience';
import { t } from '@/i18n/t';

const months = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const formatMonth = (month: string): string =>
  months.format(new Date(`${month}-01T00:00:00Z`));

interface JobEntryProps {
  job: Job;
}

export const JobEntry = ({ job }: JobEntryProps) => {
  const track = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start 75%', 'end 75%'],
  });

  return (
    <article aria-labelledby={`${job.id}-role`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <h3
            id={`${job.id}-role`}
            className="font-display text-3xl font-bold tracking-tight text-snow"
          >
            {t(job.role)}
          </h3>
          <p className="mt-1 text-lg text-mist">
            <span className="text-glow">{job.company}</span>
            <span
              aria-hidden="true"
              className="mr-2 ml-3 inline-block size-1 rounded-full bg-haze align-middle"
            />{' '}
            {t(job.place)}
          </p>
        </div>

        <p className="flex shrink-0 items-center gap-3 text-mist sm:pb-0.5">
          <span aria-hidden="true" className="relative flex size-2">
            {!still && (
              <motion.span
                className="absolute inset-0 rounded-full bg-tea"
                initial={{
                  opacity: 0,
                }}
                whileInView={{
                  scale: [1, 3],
                  opacity: [0.7, 0],
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.6,
                  repeat: 2,
                  ease: 'easeOut',
                }}
              />
            )}
            <span className="relative size-2 rounded-full bg-tea" />
          </span>
          <span>
            <time dateTime={job.start}>{formatMonth(job.start)}</time> –{' '}
            {t('experience.present')}
          </span>
        </p>
      </div>

      <p className="mt-8 max-w-[60ch] text-lg leading-relaxed">
        {t(job.summary)}
      </p>

      <div ref={track} className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute top-3.5 bottom-0 left-[5px] w-px bg-snow/10 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
        >
          <motion.div
            className="size-full origin-top bg-glow"
            style={{
              scaleY: still ? 1 : scrollYProgress,
            }}
          />
        </div>

        <ul className="flex flex-col gap-12">
          {job.highlights.map((highlight) => (
            <li key={highlight.id} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 size-[11px] rounded-full bg-ink ring-2 ring-glow"
              />
              <h4 className="font-display text-xl font-semibold text-snow">
                {t(highlight.title)}
                {highlight.ongoing && (
                  <span className="ml-3 inline-block rounded-full px-2.5 py-0.5 align-middle font-sans text-xs font-normal text-tea ring-1 ring-tea/40 ring-inset">
                    {t('experience.ongoing')}
                  </span>
                )}
              </h4>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-mist">
                {t(highlight.body)}
              </p>
              <TechList
                items={highlight.stack}
                className="mt-3 text-sm leading-relaxed text-mist"
              />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
