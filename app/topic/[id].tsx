import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BookRow from '@/components/BookRow';
import { ChevronLeftIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { booksByTopic, ideasInTopic, TOPICS, type Topic } from '@/data/cards';
import { useTheme } from '@/lib/theme';

/** All books of one topic. */
export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors, topic } = useTheme();

  const tp = TOPICS.includes(id as Topic) ? (id as Topic) : null;
  if (!tp) {
    router.replace('/topics');
    return null;
  }
  const tc = topic(tp);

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

      <Text style={[styles.heading, { color: tc.deep }]}>#{t(`topics.${tp}`)}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {`${t('counts.books', { count: booksByTopic(tp).length })} · ${t('counts.ideas', { count: ideasInTopic(tp) })}`}
      </Text>

      <View style={styles.list}>
        {booksByTopic(tp).map((book) => (
          <BookRow key={book.id} book={book} />
        ))}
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
});
