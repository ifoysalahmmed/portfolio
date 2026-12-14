import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { FaArrowDown, FaFileArrowDown } from 'react-icons/fa6';

import { KANCHENJUNGA_HEIGHT, RESUME_URL } from '@/data/site';
import { t } from '@/i18n/t';
import { Horizon } from './Horizon';
import { Stars } from './Stars';

const ease = [0.22, 1, 0.36, 1] as const;

const nameLines = [
  {
    id: 'first',
    text: t('hero.firstName'),
    delay: 0.1,
  },
  {
    id: 'last',
    text: t('hero.lastName'),
    delay: 0.22,
  },
];

export const Hero = () => {
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end start'],
  });

  const rise = (delay: number) => ({
    initial: still
      ? false
      : {
          opacity: 0,
          y: 16,
        },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: 0.9,
      delay,
      ease,
    },
  });

  return (
    <section
      ref={section}
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden md:min-h-[max(100svh,46rem)] bg-linear-to-b from-night via-ink to-ridge"
    >
      <Stars still={still} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-20%] bottom-[18%] h-[70svh] w-[110%] bg-radial from-glow/25 via-glow/5 to-transparent to-70% md:right-[-6%] md:w-[80%]"
        initial={
          still
            ? false
            : {
                opacity: 0,
              }
        }
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 3.4,
          delay: 0.6,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 md:px-8 md:pt-36">
        <h1 className="font-condensed text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.86] text-snow">
          {nameLines.map((line) => (
            <span key={line.id} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={
                  still
                    ? false
                    : {
                        y: '105%',
                      }
                }
                animate={{
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  delay: line.delay,
                  ease,
                }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-7 max-w-[34rem] text-lg leading-relaxed text-mist md:text-xl"
          {...rise(0.5)}
        >
          {t('hero.intro')}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center gap-3"
          {...rise(0.65)}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-glow px-6 py-3 font-semibold text-ink transition-colors hover:bg-snow"
          >
            {t('hero.seeWork')}
            <FaArrowDown
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-snow ring-1 ring-mist/40 transition-colors ring-inset hover:bg-snow/10 hover:ring-snow/60"
          >
            <FaFileArrowDown aria-hidden="true" className="size-4" />
            {t('hero.resume')}
          </a>
        </motion.div>
      </div>

      <div className="relative mt-auto h-[38svh] min-h-56 w-full md:absolute md:inset-x-0 md:bottom-0 md:h-auto md:min-h-0 md:aspect-[16/5]">
        <Horizon progress={scrollYProgress} still={still} />
        <p className="absolute right-5 bottom-4 text-xs text-mist/80 md:right-8 md:bottom-6 md:text-sm">
          {t('hero.caption', {
            height: KANCHENJUNGA_HEIGHT,
          })}
        </p>
      </div>
    </section>
  );
};
