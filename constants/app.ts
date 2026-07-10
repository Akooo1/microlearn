import type { Topic } from '@/data/cards';

/**
 * App-wide configuration. The working name lives here so the whole app
 * can be renamed by changing a single constant.
 */
export const APP_NAME = 'Fikr';

/** Font families loaded in the root layout (Google Fonts: Literata + Golos Text). */
export const fonts = {
  /** Reading serif — idea bodies. Literata 400. */
  reading: 'Literata_400Regular',
  /** Display serif — headings, wordmark, stat numbers. Literata 600. */
  display: 'Literata_600SemiBold',
  /** UI sans. Golos Text 400 / 500 / 600. */
  ui: 'GolosText_400Regular',
  uiMedium: 'GolosText_500Medium',
  uiSemiBold: 'GolosText_600SemiBold',
};

export interface ThemeColors {
  bg: string;
  surface: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  hairline: string;
  track: string;
  accent: string;
  accentBright: string;
  onAccent: string;
  toastBg: string;
  toastText: string;
  toastAction: string;
}

export const lightColors: ThemeColors = {
  bg: '#FAF7F2',
  surface: '#FFFDF9',
  text: '#1A1A1A',
  textSecondary: 'rgba(26,26,26,0.55)',
  textTertiary: 'rgba(26,26,26,0.42)',
  border: 'rgba(26,26,26,0.13)',
  hairline: 'rgba(26,26,26,0.09)',
  track: 'rgba(26,26,26,0.06)',
  accent: '#2E6E8E',
  accentBright: '#3A8CB0',
  onAccent: '#FAF7F2',
  toastBg: '#1A1A1A',
  toastText: '#FAF7F2',
  toastAction: '#5FA8C9',
};

export const darkColors: ThemeColors = {
  bg: '#10141A',
  surface: '#171E28',
  text: '#ECE8E0',
  textSecondary: 'rgba(236,232,224,0.55)',
  textTertiary: 'rgba(236,232,224,0.42)',
  border: 'rgba(236,232,224,0.16)',
  hairline: 'rgba(236,232,224,0.1)',
  track: 'rgba(236,232,224,0.08)',
  accent: '#5FA8C9',
  accentBright: '#7BBCD9',
  onAccent: '#10141A',
  toastBg: '#1A1A1A',
  toastText: '#FAF7F2',
  toastAction: '#5FA8C9',
};

/** Per-topic tag colors: constant across languages, label translates. */
export const topicPalette: Record<
  Topic,
  { deep: string; tint: string; deepDark: string; tintDark: string }
> = {
  habits: { deep: '#9A5B34', tint: '#F2E4D8', deepDark: '#D9A98C', tintDark: 'rgba(154,91,52,0.22)' },
  money: { deep: '#83702C', tint: '#EFE9D0', deepDark: '#CBB878', tintDark: 'rgba(131,112,44,0.25)' },
  leadership: { deep: '#2E6E8E', tint: '#DCE9F0', deepDark: '#8CC0DA', tintDark: 'rgba(46,110,142,0.25)' },
  philosophy: { deep: '#6E5A8E', tint: '#E6E0EF', deepDark: '#B4A6D6', tintDark: 'rgba(110,90,142,0.25)' },
  health: { deep: '#4E7D57', tint: '#DEEAE0', deepDark: '#9CC5A5', tintDark: 'rgba(78,125,87,0.25)' },
};
