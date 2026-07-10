import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import { APP_NAME, colors } from '@/constants/app';

export default function Home() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.tagline}>{t('app.tagline')}</Text>
      <LanguageSwitcher />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 24,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    color: colors.accent,
  },
  tagline: {
    fontSize: 17,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
