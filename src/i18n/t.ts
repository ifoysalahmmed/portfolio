import { en } from './en';

export type MessageKey = keyof typeof en;

export type MessageParams = Record<string, string | number>;

const numbers = new Intl.NumberFormat('en');

export const t = (key: MessageKey, params: MessageParams = {}): string =>
  en[key].replace(/\{(\w+)\}/g, (blank, name: string) => {
    const value = params[name];

    if (value === undefined) {
      return blank;
    }

    return typeof value === 'number' ? numbers.format(value) : value;
  });
