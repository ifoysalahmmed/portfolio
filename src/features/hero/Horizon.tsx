import {
  motion,
  type MotionStyle,
  type MotionValue,
  useTransform,
} from 'motion/react';

import { ridgePath } from './ridge';

const WIDTH = 1600;
const HEIGHT = 500;

const himalaya = ridgePath({
  width: WIDTH,
  bottom: HEIGHT,
  base: 330,
  roughness: 9,
  seed: 8586,
  peaks: [
    {
      at: 150,
      height: 25,
      spread: 120,
      sharpness: 1.4,
    },
    {
      at: 420,
      height: 40,
      spread: 110,
      sharpness: 1.3,
    },
    {
      at: 700,
      height: 60,
      spread: 90,
      sharpness: 1.2,
    },
    {
      at: 905,
      height: 130,
      spread: 65,
      sharpness: 1.1,
    },
    {
      at: 1000,
      height: 175,
      spread: 55,
      sharpness: 1.05,
    },
    {
      at: 1072,
      height: 120,
      spread: 60,
      sharpness: 1.15,
    },
    {
      at: 1260,
      height: 95,
      spread: 90,
      sharpness: 1.25,
    },
    {
      at: 1470,
      height: 55,
      spread: 110,
      sharpness: 1.4,
    },
  ],
});

const foothills = ridgePath({
  width: WIDTH,
  bottom: HEIGHT,
  base: 395,
  roughness: 6,
  seed: 27,
  peaks: [
    {
      at: 260,
      height: 40,
      spread: 220,
      sharpness: 2,
    },
    {
      at: 860,
      height: 30,
      spread: 260,
      sharpness: 2,
    },
    {
      at: 1420,
      height: 45,
      spread: 200,
      sharpness: 2,
    },
  ],
});

const nearHills = ridgePath({
  width: WIDTH,
  bottom: HEIGHT,
  base: 440,
  roughness: 3,
  seed: 5,
  peaks: [
    {
      at: 520,
      height: 24,
      spread: 300,
      sharpness: 2,
    },
    {
      at: 1240,
      height: 20,
      spread: 260,
      sharpness: 2,
    },
  ],
});

const teaGarden = 'M0,470 Q400,440 800,456 T1600,446 L1600,500 L0,500 Z';

const teaRows = [
  {
    id: 'row-1',
    d: 'M-20,466 Q420,436 820,452 T1620,442',
    dash: '2 14',
    width: 3,
  },
  {
    id: 'row-2',
    d: 'M-20,478 Q400,448 800,464 T1620,456',
    dash: '3 15',
    width: 4,
  },
  {
    id: 'row-3',
    d: 'M-20,492 Q380,462 780,478 T1620,472',
    dash: '4 16',
    width: 5,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

interface HorizonProps {
  progress: MotionValue<number>;
  still: boolean;
}

export const Horizon = ({ progress, still }: HorizonProps) => {
  const farShift = useTransform(progress, [0, 1], [0, 30]);
  const midShift = useTransform(progress, [0, 1], [0, 60]);
  const nearShift = useTransform(progress, [0, 1], [0, 100]);

  const drift = (shift: MotionValue<number>): MotionStyle =>
    still
      ? {}
      : {
          y: shift,
        };

  return (
    <svg
      viewBox={`0 0 ${String(WIDTH)} ${String(HEIGHT)}`}
      preserveAspectRatio="xMidYMax slice"
      className="block h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="horizon-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:var(--color-snow)]" />
          <stop
            offset="0.42"
            className="[stop-color:var(--color-mist)]"
          />
          <stop offset="1" className="[stop-color:var(--color-haze)]" />
        </linearGradient>
        <linearGradient id="horizon-glow" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            className="[stop-color:var(--color-glow)] [stop-opacity:0.95]"
          />
          <stop
            offset="0.28"
            className="[stop-color:var(--color-glow)] [stop-opacity:0.55]"
          />
          <stop
            offset="0.55"
            className="[stop-color:var(--color-glow)] [stop-opacity:0]"
          />
        </linearGradient>
        <linearGradient id="horizon-mist" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            className="[stop-color:var(--color-snow)] [stop-opacity:0]"
          />
          <stop
            offset="0.6"
            className="[stop-color:var(--color-snow)] [stop-opacity:0.09]"
          />
          <stop
            offset="1"
            className="[stop-color:var(--color-snow)] [stop-opacity:0]"
          />
        </linearGradient>
        <clipPath id="horizon-himalaya">
          <path d={himalaya} />
        </clipPath>
      </defs>

      <motion.g style={drift(farShift)}>
        <path d={himalaya} fill="url(#horizon-snow)" />
        <g clipPath="url(#horizon-himalaya)">
          <motion.rect
            x="0"
            y="0"
            width={WIDTH}
            height={HEIGHT}
            fill="url(#horizon-glow)"
            initial={
              still
                ? false
                : {
                    opacity: 0,
                    y: -160,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 3.2,
              delay: 0.5,
              ease,
            }}
          />
        </g>
        <rect x="0" y="280" width={WIDTH} height="110" fill="url(#horizon-mist)" />
      </motion.g>

      <motion.g style={drift(midShift)}>
        <path d={foothills} className="fill-ridge" />
        <rect x="0" y="365" width={WIDTH} height="80" fill="url(#horizon-mist)" />
      </motion.g>

      <motion.g style={drift(nearShift)}>
        <path d={nearHills} className="fill-ridge-near" />
        <path d={teaGarden} className="fill-ink" />
        {teaRows.map((row) => (
          <path
            key={row.id}
            d={row.d}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={row.dash}
            strokeWidth={row.width}
            className="stroke-tea/35"
          />
        ))}
        <rect x="0" y="490" width={WIDTH} height="160" className="fill-ink" />
      </motion.g>
    </svg>
  );
};
