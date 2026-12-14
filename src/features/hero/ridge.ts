export interface Peak {
  at: number;
  height: number;
  spread: number;
  sharpness: number;
}

export interface RidgeOptions {
  width: number;
  bottom: number;
  base: number;
  peaks: readonly Peak[];
  roughness: number;
  seed: number;
}

const STEP = 4;

export const randomFrom = (seed: number): (() => number) => {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let next = Math.imul(state ^ (state >>> 15), state | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);

    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
};

const noiseLine = (
  length: number,
  spacing: number,
  random: () => number,
): ((x: number) => number) => {
  const knots = Array.from(
    {
      length: Math.ceil(length / spacing) + 2,
    },
    () => random() * 2 - 1,
  );

  return (x) => {
    const position = x / spacing;
    const index = Math.floor(position);
    const blend = (1 - Math.cos((position - index) * Math.PI)) / 2;
    const from = knots[index] ?? 0;
    const to = knots[index + 1] ?? 0;

    return from + (to - from) * blend;
  };
};

const lift = (x: number, peaks: readonly Peak[]): number =>
  peaks.reduce(
    (total, peak) =>
      total +
      peak.height *
        Math.exp(-((Math.abs(x - peak.at) / peak.spread) ** peak.sharpness)),
    0,
  );

export const ridgePath = ({
  width,
  bottom,
  base,
  peaks,
  roughness,
  seed,
}: RidgeOptions): string => {
  const random = randomFrom(seed);
  const broad = noiseLine(width, 90, random);
  const fine = noiseLine(width, 13, random);
  const points: string[] = [];

  for (let x = 0; x <= width; x += STEP) {
    const height = lift(x, peaks);
    const rock = 0.3 + height / 280;
    const y = base - height - roughness * (broad(x) + fine(x) * rock);
    points.push(`${String(x)},${y.toFixed(1)}`);
  }

  return `M0,${String(bottom)} L${points.join(' L')} L${String(width)},${String(bottom)} Z`;
};
