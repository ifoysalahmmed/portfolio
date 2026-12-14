import { motion } from 'motion/react';

import { randomFrom } from './ridge';

const random = randomFrom(1971);

const stars = Array.from(
  {
    length: 70,
  },
  (_, index) => ({
    id: `star-${String(index)}`,
    x: random() * 1600,
    y: random() * 420,
    size: 0.6 + random() * 1.1,
    opacity: 0.25 + random() * 0.55,
  }),
);

interface StarsProps {
  still: boolean;
}

export const Stars = ({ still }: StarsProps) => (
  <motion.svg
    viewBox="0 0 1600 900"
    preserveAspectRatio="xMidYMin slice"
    className="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
    focusable="false"
    initial={
      still
        ? false
        : {
            opacity: 1,
          }
    }
    animate={{
      opacity: 0.4,
    }}
    transition={{
      duration: 3.6,
      delay: 0.5,
    }}
  >
    {stars.map((star) => (
      <circle
        key={star.id}
        cx={star.x}
        cy={star.y}
        r={star.size}
        opacity={star.opacity}
        className="fill-snow"
      />
    ))}
  </motion.svg>
);
