import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  Literata_400Regular,
  Literata_600SemiBold,
} from '@expo-google-fonts/literata';
import {
  GolosText_400Regular,
  GolosText_500Medium,
  GolosText_600SemiBold,
} from '@expo-google-fonts/golos-text';

import { initI18n } from '@/i18n';
import { StoreProvider } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function RootLayout() {
  const [i18nReady, setI18nReady] = useState(false);
  const [fontsLoaded, fontError] = useFonts({
    Literata_400Regular,
    Literata_600SemiBold,
    GolosText_400Regular,
    GolosText_500Medium,
    GolosText_600SemiBold,
  });
  const { dark, colors } = useTheme();

  useEffect(() => {
    initI18n().then(() => setI18nReady(true));
  }, []);

  // Proceed on font error too: system fonts are an acceptable fallback.
  if (!i18nReady || (!fontsLoaded && !fontError)) return null;

  return (
    <StoreProvider>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      />
    </StoreProvider>
  );
}
