import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import IdeaCard from '@/components/IdeaCard';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { colors } from '@/constants/app';
import { cards, type IdeaCard as IdeaCardData } from '@/data/cards';

export default function FeedScreen() {
  const [pageHeight, setPageHeight] = useState(0);

  return (
    <View
      style={styles.container}
      onLayout={(e) => setPageHeight(Math.round(e.nativeEvent.layout.height))}
    >
      {pageHeight > 0 && (
        <FlatList<IdeaCardData>
          data={cards}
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
  switcher: {
    position: 'absolute',
    top: 60,
    right: 20,
  },
});
