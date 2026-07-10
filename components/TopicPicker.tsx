import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { colors } from '@/constants/app';
import { TOPICS, type Topic } from '@/data/cards';

interface Props {
  selected: Topic[];
  onToggle: (topic: Topic) => void;
}

export default function TopicPicker({ selected, onToggle }: Props) {
  const { t } = useTranslation();

  return (
    <View style={styles.wrap}>
      {TOPICS.map((topic) => {
        const active = selected.includes(topic);
        return (
          <Pressable
            key={topic}
            onPress={() => onToggle(topic)}
            style={[styles.chip, active && styles.chipActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>
              #{t(`topics.${topic}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});
