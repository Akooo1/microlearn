import { useColorScheme } from 'react-native';

import { darkColors, lightColors, topicPalette, type ThemeColors } from '@/constants/app';
import type { Topic } from '@/data/cards';

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  topic: (t: Topic) => { deep: string; tint: string };
}

export function useTheme(): Theme {
  const dark = useColorScheme() === 'dark';
  const colors = dark ? darkColors : lightColors;
  return {
    dark,
    colors,
    topic: (t: Topic) => ({
      deep: dark ? topicPalette[t].deepDark : topicPalette[t].deep,
      tint: dark ? topicPalette[t].tintDark : topicPalette[t].tint,
    }),
  };
}
