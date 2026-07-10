import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GirihStar } from '@/components/Girih';
import { ChevronRightIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { booksByTopic, cards, ideasInTopic, TOPICS } from '@/data/cards';
import { useTheme } from '@/lib/theme';

export default function TopicsScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.text }]}>{t('topicsScreen.title')}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {`${TOPICS.length} · ${t('counts.ideas', { count: cards.length })}`}
      </Text>

      <View style={styles.list}>
        {TOPICS.map((tp) => {
          const tc = topic(tp);
          return (
            <Pressable
              key={tp}
              onPress={() => router.push(`/topic/${tp}`)}
              accessibilityRole="button"
              style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.hairline }]}
            >
              <View style={[styles.tile, { backgroundColor: tc.tint }]}>
                <GirihStar size={26} color={tc.deep} />
              </View>
              <View style={styles.middle}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>#{t(`topics.${tp}`)}</Text>
                <Text style={[styles.rowCaption, { color: colors.textSecondary }]}>
                  {`${t('counts.books', { count: booksByTopic(tp).length })} · ${t('counts.ideas', { count: ideasInTopic(tp) })}`}
                </Text>
              </View>
              <ChevronRightIcon size={20} color={colors.textTertiary} />
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
  },
  subtitle: {
    fontFamily: fonts.ui,
    fontSize: 13,
    marginTop: 6,
  },
  list: {
    marginTop: 24,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  tile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    gap: 3,
  },
  rowTitle: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 17,
  },
  rowCaption: {
    fontFamily: fonts.ui,
    fontSize: 12.5,
  },
});
