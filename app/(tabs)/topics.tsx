import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import TopicPicker from '@/components/TopicPicker';
import { colors } from '@/constants/app';
import type { Topic } from '@/data/cards';
import { useStore } from '@/lib/store';

export default function TopicsScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { selectedTopics, setSelectedTopics } = useStore();

  const toggle = (topic: Topic) =>
    setSelectedTopics(
      selectedTopics.includes(topic)
        ? selectedTopics.filter((x) => x !== topic)
        : [...selectedTopics, topic],
    );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 24 }]}>
      <Text style={styles.title}>{t('topicsScreen.title')}</Text>
      <Text style={styles.subtitle}>{t('topicsScreen.subtitle')}</Text>
      <View style={styles.picker}>
        <TopicPicker selected={selectedTopics} onToggle={toggle} />
      </View>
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
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textMuted,
    marginTop: 8,
  },
  picker: {
    marginTop: 32,
  },
});
