import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/app';
import { cards, type IdeaCard as IdeaCardData } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useStore } from '@/lib/store';

export default function SavedScreen() {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { savedIds } = useStore();

  const savedCards = cards.filter((card) => savedIds.includes(card.id));
  const lang = i18n.language as Language;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 24 }]}>
      <Text style={styles.title}>{t('savedScreen.title')}</Text>
      {savedCards.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{t('savedScreen.empty')}</Text>
        </View>
      ) : (
        <FlatList<IdeaCardData>
          data={savedCards}
          keyExtractor={(card) => card.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemTopic}>#{t(`topics.${item.topic}`)}</Text>
              <Text style={styles.itemIdea}>{item.idea[lang] ?? item.idea[DEFAULT_LANGUAGE]}</Text>
              <Text style={styles.itemSource}>
                {item.source.title} — {item.source.author}
              </Text>
            </View>
          )}
        />
      )}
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
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 17,
    lineHeight: 26,
    color: colors.textMuted,
    textAlign: 'center',
  },
  list: {
    paddingVertical: 24,
    gap: 16,
  },
  item: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 10,
  },
  itemTopic: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.accent,
  },
  itemIdea: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  itemSource: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
