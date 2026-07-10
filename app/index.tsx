import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useTranslation } from 'react-i18next';

import IdeaCard from '@/components/IdeaCard';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { colors } from '@/constants/app';
import { cards, type IdeaCard as IdeaCardData } from '@/data/cards';
import { useStore } from '@/lib/store';

export default function FeedScreen() {
  const { t } = useTranslation();
  const { onboarded, selectedTopics } = useStore();
  const [pageHeight, setPageHeight] = useState(0);

  if (!onboarded) return <Redirect href="/onboarding" />;

  const visibleCards = cards.filter((card) => selectedTopics.includes(card.topic));

  return (
    <View
      style={styles.container}
      onLayout={(e) => setPageHeight(Math.round(e.nativeEvent.layout.height))}
    >
      {visibleCards.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{t('feed.empty')}</Text>
        </View>
      ) : (
        pageHeight > 0 && (
          <FlatList<IdeaCardData>
            data={visibleCards}
            keyExtractor={(card) => card.id}
            renderItem={({ item }) => <IdeaCard card={item} height={pageHeight} />}
            pagingEnabled
            decelerationRate="fast"
            showsVerticalScrollIndicator={false}
            getItemLayout={(_, index) => ({
              length: pageHeight,
              offset: pageHeight * index,
              index,
            })}
          />
        )
      )}
      <View style={styles.switcher}>
        <LanguageSwitcher />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
  switcher: {
    position: 'absolute',
    top: 60,
    right: 20,
  },
});
