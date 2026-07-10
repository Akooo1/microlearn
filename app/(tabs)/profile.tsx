import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DiamondDivider } from '@/components/Girih';
import { LanguageSegmented } from '@/components/LanguageSwitcher';
import { fonts } from '@/constants/app';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();
  const { selectedTopics, readIds, savedIds } = useStore();

  const stats = [
    { key: 'statRead', value: readIds.length },
    { key: 'statSaved', value: savedIds.length },
    { key: 'statTopics', value: selectedTopics.length },
  ] as const;

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.text }]}>{t('profile.title')}</Text>

      <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
        {t('profile.language').toUpperCase()}
      </Text>
      <LanguageSegmented />

      <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
        {t('profile.myTopics').toUpperCase()}
      </Text>
      <View style={styles.chips}>
        {selectedTopics.map((tp) => {
          const tc = topic(tp);
          return (
            <View key={tp} style={[styles.chip, { backgroundColor: tc.tint }]}>
              <Text style={[styles.chipLabel, { color: tc.deep }]}>#{t(`topics.${tp}`)}</Text>
            </View>
          );
        })}
        <Pressable
          onPress={() => router.push('/topics')}
          accessibilityRole="button"
          style={[styles.addChip, { borderColor: colors.accent }]}
        >
          <Text style={[styles.addChipLabel, { color: colors.accent }]}>{t('profile.addTopic')}</Text>
        </Pressable>
      </View>

      <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
        {t('profile.stats').toUpperCase()}
      </Text>
      <View style={styles.statRow}>
        {stats.map((s) => (
          <View
            key={s.key}
            style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.hairline }]}
          >
            <Text style={[styles.statNumber, { color: colors.text }]}>{s.value}</Text>
            <Text style={[styles.statCaption, { color: colors.textSecondary }]} numberOfLines={2}>
              {t(`profile.${s.key}`)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.ornament}>
        <DiamondDivider width={200} color={colors.accent} opacity={0.4} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
  },
  sectionLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 13,
    letterSpacing: 0.78,
    marginTop: 26,
    marginBottom: 12,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'center',
  },
  chip: {
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 15,
  },
  chipLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 14,
  },
  addChip: {
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    paddingVertical: 9,
    paddingHorizontal: 15,
  },
  addChipLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 14,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 4,
  },
  statNumber: {
    fontFamily: fonts.display,
    fontSize: 26,
  },
  statCaption: {
    fontFamily: fonts.ui,
    fontSize: 12,
    lineHeight: 16,
  },
  ornament: {
    alignItems: 'center',
    marginTop: 44,
  },
});
