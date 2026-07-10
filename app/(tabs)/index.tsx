import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BookRow from '@/components/BookRow';
import { fonts } from '@/constants/app';
import { booksByTopic, ideasInTopic } from '@/data/cards';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

/** Home: the library. Books grouped by the user's selected topics. */
export default function LibraryScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();
  const { selectedTopics } = useStore();

  const totalBooks = selectedTopics.reduce((s, tp) => s + booksByTopic(tp).length, 0);
  const totalIdeas = selectedTopics.reduce((s, tp) => s + ideasInTopic(tp), 0);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.text }]}>{t('library.title')}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {selectedTopics.length > 0
          ? `${t('counts.books', { count: totalBooks })} · ${t('counts.ideas', { count: totalIdeas })}`
          : t('library.subtitle')}
      </Text>

      {selectedTopics.length === 0 ? (
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>{t('library.empty')}</Text>
        </View>
      ) : (
        selectedTopics.map((tp) => {
          const tc = topic(tp);
          return (
            <View key={tp} style={styles.section}>
              <View style={[styles.sectionTag, { backgroundColor: tc.tint }]}>
                <Text style={[styles.sectionTagLabel, { color: tc.deep }]}>#{t(`topics.${tp}`)}</Text>
              </View>
              <View style={styles.bookList}>
                {booksByTopic(tp).map((book) => (
                  <BookRow key={book.id} book={book} />
                ))}
              </View>
            </View>
          );
        })
      )}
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
  empty: {
    paddingVertical: 64,
    paddingHorizontal: 8,
  },
  emptyText: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
  },
  section: {
    marginTop: 28,
  },
  sectionTag: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 13,
    marginBottom: 12,
  },
  sectionTagLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 12,
    letterSpacing: 0.48,
  },
  bookList: {
    gap: 12,
  },
});
