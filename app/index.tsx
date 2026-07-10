import { StyleSheet, View } from 'react-native';

import IdeaCard from '@/components/IdeaCard';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { colors } from '@/constants/app';
import { cards } from '@/data/cards';

export default function Home() {
  return (
    <View style={styles.container}>
      <IdeaCard card={cards[0]} />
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
