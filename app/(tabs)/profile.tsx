import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import { APP_NAME, colors } from '@/constants/app';
import { useStore } from '@/lib/store';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { selectedTopics } = useStore();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 24 }]}>
      <Text style={styles.title}>{t('profile.title')}</Text>
      <Text style={styles.tagline}>
        {APP_NAME} — {t('app.tagline')}
      </Text>

      <Text style={styles.sectionLabel}>{t('profile.language')}</Text>
      <LanguageSwitcher />

      <View style={styles.topicsHeader}>
        <Text style={styles.sectionLabel}>{t('profile.myTopics')}</Text>
        <Pressable onPress={() => router.push('/topics')} accessibilityRole="button">
          <Text style={styles.editLink}>{t('profile.editTopics')}</Text>
        </Pressable>
      </View>
      <View style={styles.topicList}>
        {selectedTopics.map((topic) => (
          <View key={topic} style={styles.topicChip}>
            <Text style={styles.topicChipText}>#{t(`topics.${topic}`)}</Text>
          </View>
        ))}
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
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.text,
  },
  tagline: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 6,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginTop: 36,
    marginBottom: 14,
  },
  topicsHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  editLink: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
  },
  topicList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  topicChip: {
    backgroundColor: colors.accentSoft,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  topicChipText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
  },
});
