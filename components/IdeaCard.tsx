import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/app';
import type { IdeaCard as IdeaCardData } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useStore } from '@/lib/store';

interface Props {
  card: IdeaCardData;
  /** Exact height of one feed page; falls back to flex: 1 when omitted. */
  height?: number;
}

export default function IdeaCard({ card, height }: Props) {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { upvotedIds, savedIds, toggleUpvote, toggleSave } = useStore();

  const idea = card.idea[i18n.language as Language] ?? card.idea[DEFAULT_LANGUAGE];
  const upvoted = upvotedIds.includes(card.id);
  const saved = savedIds.includes(card.id);

  return (
    <View
      style={[
        styles.container,
        height ? { height } : styles.fill,
        { paddingTop: insets.top + 24, paddingBottom: Math.max(insets.bottom, 16) + 16 },
      ]}
    >
      <View style={styles.topicChip}>
        <Text style={styles.topicText}>#{t(`topics.${card.topic}`)}</Text>
      </View>

      <View style={styles.ideaWrap}>
        <Text style={styles.ideaText}>{idea}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.source}>
          <Text style={styles.sourceTitle} numberOfLines={2}>
            {card.source.title}
          </Text>
          <Text style={styles.sourceAuthor} numberOfLines={1}>
            {card.source.author}
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleUpvote(card.id)}
            style={[styles.actionButton, upvoted && styles.actionButtonActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: upvoted }}
          >
            <Text style={[styles.actionText, upvoted && styles.actionTextActive]}>
              ▲ {t('card.upvote')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => toggleSave(card.id)}
            style={[styles.actionButton, saved && styles.actionButtonActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: saved }}
          >
            <Text style={[styles.actionText, saved && styles.actionTextActive]}>
              🔖 {saved ? t('card.saved') : t('card.save')}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingHorizontal: 28,
  },
  fill: {
    flex: 1,
  },
  topicChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  topicText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '600',
  },
  ideaWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  ideaText: {
    fontSize: 26,
    lineHeight: 38,
    fontWeight: '500',
    color: colors.text,
  },
  footer: {
    gap: 20,
  },
  source: {
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
    paddingLeft: 12,
  },
  sourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  sourceAuthor: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  actionButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  actionTextActive: {
    color: '#FFFFFF',
  },
});
