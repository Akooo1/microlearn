import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import TopicPicker from '@/components/TopicPicker';
import { APP_NAME, colors } from '@/constants/app';
import type { Topic } from '@/data/cards';
import { useStore } from '@/lib/store';

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { setSelectedTopics } = useStore();
  const [selection, setSelection] = useState<Topic[]>([]);

  const toggle = (topic: Topic) =>
    setSelection((prev) =>
      prev.includes(topic) ? prev.filter((x) => x !== topic) : [...prev, topic],
    );

  const start = () => {
    setSelectedTopics(selection);
    router.replace('/');
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 32, paddingBottom: Math.max(insets.bottom, 16) + 16 },
      ]}
    >
      <Text style={styles.brand}>{APP_NAME}</Text>
      <Text style={styles.title}>{t('onboarding.title')}</Text>
      <Text style={styles.subtitle}>{t('onboarding.subtitle')}</Text>

      <View style={styles.picker}>
        <TopicPicker selected={selection} onToggle={toggle} />
      </View>

      <View style={styles.footer}>
        <LanguageSwitcher />
        <Pressable
          onPress={start}
          disabled={selection.length === 0}
          style={[styles.startButton, selection.length === 0 && styles.startButtonDisabled]}
          accessibilityRole="button"
        >
          <Text style={styles.startText}>{t('onboarding.start')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 28,
  },
  brand: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: colors.text,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textMuted,
    marginTop: 12,
  },
  picker: {
    flex: 1,
    justifyContent: 'center',
  },
  footer: {
    gap: 16,
  },
  startButton: {
    backgroundColor: colors.accent,
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  startButtonDisabled: {
    opacity: 0.4,
  },
  startText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
