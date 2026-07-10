import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyStars } from '@/components/Girih';
import { BookmarkIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { findCard, type CardRef } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function SavedScreen() {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();
  const { savedIds } = useStore();

  const lang = i18n.language as Language;
  const savedCards = savedIds
    .map((id) => findCard(id))
    .filter((c): c is CardRef => !!c);

  if (savedCards.length === 0) {
    return (
      <View style={[styles.emptyScreen, { backgroundColor: colors.bg }]}>
        <EmptyStars color={colors.accent} />
        <Text style={[styles.emptyTitle, { color: colors.text }]}>{t('savedScreen.emptyTitle')}</Text>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          {t('savedScreen.emptyText')}
        </Text>
        <Pressable
          onPress={() => router.push('/')}
          accessibilityRole="button"
          style={[styles.ghost, { borderColor: colors.accent }]}
        >
          <Text style={[styles.ghostLabel, { color: colors.accent }]}>
            {t('savedScreen.goToLibrary')}
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList<CardRef>
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 24 }]}
      data={savedCards}
      keyExtractor={(c) => c.idea.id}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={styles.headerBlock}>
          <Text style={[styles.heading, { color: colors.text }]}>{t('savedScreen.title')}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t('counts.ideas', { count: savedCards.length })}
          </Text>
        </View>
      }
      renderItem={({ item }) => {
        const tc = topic(item.book.topic);
        return (
          <Pressable
            onPress={() =>
              router.push(`/reader/${item.book.id}?c=${item.chapterIndex}&i=${item.ideaIndex}`)
            }
            accessibilityRole="button"
            style={[styles.item, { backgroundColor: colors.surface, borderColor: colors.hairline }]}
          >
            <View style={styles.itemTop}>
              <View style={[styles.tag, { backgroundColor: tc.tint }]}>
                <Text style={[styles.tagLabel, { color: tc.deep }]}>
                  #{t(`topics.${item.book.topic}`)}
                </Text>
              </View>
              <BookmarkIcon size={16} color={colors.accent} filled />
            </View>
            <Text style={[styles.excerpt, { color: colors.text }]} numberOfLines={3}>
              {item.idea.body[lang] ?? item.idea.body[DEFAULT_LANGUAGE]}
            </Text>
            <Text style={[styles.source, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.book.title[lang] ?? item.book.title[DEFAULT_LANGUAGE]} —{' '}
              {item.book.author[lang] ?? item.book.author[DEFAULT_LANGUAGE]}
            </Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 12,
  },
  headerBlock: {
    marginBottom: 12,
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
  item: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  itemTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 11,
  },
  tagLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.44,
  },
  excerpt: {
    fontFamily: fonts.reading,
    fontSize: 15,
    lineHeight: 22.5,
  },
  source: {
    fontFamily: fonts.ui,
    fontSize: 12.5,
  },
  emptyScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 14,
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: 21,
    marginTop: 12,
  },
  emptyText: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
  },
  ghost: {
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginTop: 10,
  },
  ghostLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 15,
  },
});
