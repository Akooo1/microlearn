import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { fonts } from '@/constants/app';
import { TOPICS, type Topic } from '@/data/cards';
import { useTheme } from '@/lib/theme';

interface Props {
  selected: Topic[];
  onToggle: (topic: Topic) => void;
}

/** Multi-select topic chips: selected = topic tint + deep color + check suffix. */
export default function TopicPicker({ selected, onToggle }: Props) {
  const { t } = useTranslation();
  const { colors, topic } = useTheme();

  return (
    <View style={styles.wrap}>
      {TOPICS.map((id) => {
        const active = selected.includes(id);
        const tc = topic(id);
        return (
          <Pressable
            key={id}
            onPress={() => onToggle(id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.chip,
              active
                ? { backgroundColor: tc.tint, borderColor: tc.deep }
                : { borderColor: colors.border },
            ]}
          >
            <Text style={[styles.label, { color: active ? tc.deep : colors.text }]}>
              #{t(`topics.${id}`)}
              {active ? ' ✓' : ''}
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
    gap: 10,
  },
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
  },
});
