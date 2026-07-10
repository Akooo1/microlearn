import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChapterArt } from '@/components/Girih';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { findBook } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

/** Book detail: cover, description, chapter list with generated art. */
export default function BookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();
  const { readIds } = useStore();

  const book = id ? findBook(id) : undefined;
  if (!book || book.comingSoon) {
    router.replace('/');
    return null;
  }

  const lang = i18n.language as Language;
  const tc = topic(book.topic);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel={t('common.back')}
        style={[styles.back, { backgroundColor: colors.surface, borderColor: colors.border }]}
      >
        <ChevronLeftIcon size={20} color={colors.text} />
      </Pressable>

      <View style={styles.header}>
        <ChapterArt pattern={book.id.length} size={72} deep={tc.deep} tint={tc.tint} radius={16} />
        <View style={styles.headerText}>
          <View style={[styles.tag, { backgroundColor: tc.tint }]}>
            <Text style={[styles.tagLabel, { color: tc.deep }]}>#{t(`topics.${book.topic}`)}</Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            {book.title[lang] ?? book.title[DEFAULT_LANGUAGE]}
          </Text>
          <Text style={[styles.author, { color: colors.textSecondary }]}>
            {book.author[lang] ?? book.author[DEFAULT_LANGUAGE]} · {t('medium.book')}
          </Text>
        </View>
      </View>

      {book.description && (
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {book.description[lang] ?? book.description[DEFAULT_LANGUAGE]}
        </Text>
      )}

      <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>
        {t('book.chapters').toUpperCase()}
      </Text>

      <View style={styles.list}>
        {book.chapters.map((chapter, index) => {
          const readCount = chapter.ideas.filter((i) => readIds.includes(i.id)).length;
          return (
            <Pressable
              key={chapter.id}
              onPress={() => router.push(`/reader/${book.id}?c=${index}`)}
              accessibilityRole="button"
              style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.hairline }]}
            >
              <ChapterArt pattern={chapter.art} size={48} deep={tc.deep} tint={tc.tint} />
              <View style={styles.middle}>
                <Text style={[styles.rowCaption, { color: colors.textTertiary }]}>
                  {t('book.chapterN', { n: index + 1 })}
                </Text>
                <Text style={[styles.rowTitle, { color: colors.text }]} numberOfLines={2}>
                  {chapter.title[lang] ?? chapter.title[DEFAULT_LANGUAGE]}
                </Text>
                <Text style={[styles.rowCaption, { color: colors.textSecondary }]}>
                  {t('counts.ideas', { count: chapter.ideas.length })}
                  {readCount > 0 && ` · ${t('counts.read', { count: readCount })}`}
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
  back: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
    gap: 8,
  },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 11,
  },
  tagLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.44,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 30,
  },
  author: {
    fontFamily: fonts.ui,
    fontSize: 13,
  },
  description: {
    fontFamily: fonts.ui,
    fontSize: 14.5,
    lineHeight: 22,
    marginTop: 18,
  },
  sectionLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 13,
    letterSpacing: 0.78,
    marginTop: 28,
    marginBottom: 14,
  },
  list: {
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
  middle: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 16,
    lineHeight: 21,
  },
  rowCaption: {
    fontFamily: fonts.ui,
    fontSize: 12.5,
  },
});
