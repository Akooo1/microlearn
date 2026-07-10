import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DiamondDivider, GirihStar } from '@/components/Girih';
import { LanguageChips } from '@/components/LanguageSwitcher';
import TopicPicker from '@/components/TopicPicker';
import { APP_NAME, fonts } from '@/constants/app';
import type { Topic } from '@/data/cards';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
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

  const disabled = selection.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.bg, paddingTop: insets.top + 32 }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <GirihStar size={44} color={colors.accent} strokeWidth={1.6} />
        <Text style={[styles.wordmark, { color: colors.text }]}>{APP_NAME}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{t('app.tagline')}</Text>

        <View style={styles.divider}>
          <DiamondDivider width={220} color={colors.accent} opacity={0.55} />
        </View>

        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
          {t('onboarding.languageLabel').toUpperCase()}
        </Text>
        <LanguageChips />

        <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
          {t('onboarding.topicsLabel').toUpperCase()}
        </Text>
        <TopicPicker selected={selection} onToggle={toggle} />
        <Text style={[styles.helper, { color: colors.textTertiary }]}>
          {t('onboarding.topicsHelper')}
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 12 }]}>
        <Pressable
          onPress={start}
          disabled={disabled}
          accessibilityRole="button"
          style={[styles.cta, { backgroundColor: colors.accent }, disabled && styles.ctaDisabled]}
        >
          <Text style={[styles.ctaLabel, { color: colors.onAccent }]}>{t('onboarding.start')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  wordmark: {
    fontFamily: fonts.display,
    fontSize: 40,
    marginTop: 18,
  },
  subtitle: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
  },
  divider: {
    marginTop: 24,
    marginBottom: 4,
  },
  sectionLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 13,
    letterSpacing: 0.78,
    marginTop: 28,
    marginBottom: 14,
  },
  helper: {
    fontFamily: fonts.ui,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 14,
  },
  footer: {
    paddingHorizontal: 28,
    paddingTop: 12,
  },
  cta: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaDisabled: {
    opacity: 0.4,
  },
  ctaLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 17,
  },
});
