import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ChapterArt } from '@/components/Girih';
import { ChevronRightIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { ideasInBook, type Book } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useTheme } from '@/lib/theme';

/** Library / topic-screen row for one book; disabled with a badge when coming soon. */
export default function BookRow({ book }: { book: Book }) {
  const { t, i18n } = useTranslation();
  const { colors, topic } = useTheme();
  const lang = i18n.language as Language;
  const tc = topic(book.topic);
  const soon = !!book.comingSoon;

  return (
    <Pressable
      onPress={() => router.push(`/book/${book.id}`)}
      disabled={soon}
      accessibilityRole="button"
      style={[
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.hairline },
        soon && styles.rowSoon,
      ]}
    >
      <ChapterArt pattern={book.id.length} size={48} deep={tc.deep} tint={tc.tint} />
      <View style={styles.middle}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {book.title[lang] ?? book.title[DEFAULT_LANGUAGE]}
        </Text>
        <Text style={[styles.caption, { color: colors.textSecondary }]} numberOfLines={1}>
          {book.author[lang] ?? book.author[DEFAULT_LANGUAGE]}
          {!soon &&
            ` · ${t('counts.chapters', { count: book.chapters.length })} · ${t('counts.ideas', { count: ideasInBook(book) })}`}
        </Text>
      </View>
      {soon ? (
        <View style={[styles.soonBadge, { borderColor: colors.border }]}>
          <Text style={[styles.soonLabel, { color: colors.textTertiary }]}>{t('book.comingSoon')}</Text>
        </View>
      ) : (
        <ChevronRightIcon size={20} color={colors.textTertiary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  rowSoon: {
    opacity: 0.72,
  },
  middle: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 16,
    lineHeight: 21,
  },
  caption: {
    fontFamily: fonts.ui,
    fontSize: 12.5,
    lineHeight: 17,
  },
  soonBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  soonLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 11,
  },
});
