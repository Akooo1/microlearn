import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { BookmarkIcon, ChevronUpIcon } from '@/components/Icons';
import { fonts } from '@/constants/app';
import { baseUpvotes, type CardRef } from '@/data/cards';
import { DEFAULT_LANGUAGE, formatNumber, type Language } from '@/i18n';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

interface Props {
  card: CardRef;
  /** Exact height of one pager page. */
  height: number;
  /** Show the swipe-up affordance at the bottom of this card. */
  showHint?: boolean;
  /** Called when the user turns the save state ON (drives the toast). */
  onSaved?: (ideaId: string) => void;
}

function useSpringPop() {
  const scale = useRef(new Animated.Value(1)).current;
  const pop = () => {
    scale.setValue(1);
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.15, speed: 40, bounciness: 10, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, speed: 40, bounciness: 10, useNativeDriver: true }),
    ]).start();
  };
  return { scale, pop };
}

export default function IdeaCard({ card, height, showHint = false, onSaved }: Props) {
  const { t, i18n } = useTranslation();
  const { colors, topic, dark } = useTheme();
  const { upvotedIds, savedIds, toggleUpvote, toggleSave } = useStore();
  const upvotePop = useSpringPop();
  const savePop = useSpringPop();

  const lang = i18n.language as Language;
  const body = card.idea.body[lang] ?? card.idea.body[DEFAULT_LANGUAGE];
  const longBody = body.length > 200;
  const tc = topic(card.book.topic);

  const upvoted = upvotedIds.includes(card.idea.id);
  const saved = savedIds.includes(card.idea.id);
  const upvoteCount = baseUpvotes(card.idea.id) + (upvoted ? 1 : 0);

  const onUpvote = () => {
    toggleUpvote(card.idea.id);
    upvotePop.pop();
  };
  const onSave = () => {
    if (!saved) onSaved?.(card.idea.id);
    toggleSave(card.idea.id);
    savePop.pop();
  };

  return (
    <View style={[styles.container, { height, backgroundColor: colors.bg }]}>
      <View style={[styles.tag, { backgroundColor: tc.tint }]}>
        <Text style={[styles.tagLabel, { color: tc.deep }]}>#{t(`topics.${card.book.topic}`)}</Text>
      </View>

      <View style={styles.bodyWrap}>
        <Text
          style={[
            styles.body,
            { color: colors.text },
            longBody && styles.bodyLong,
          ]}
        >
          {body}
        </Text>
      </View>

      <View style={styles.source}>
        <View style={[styles.sourceRule, { backgroundColor: colors.accent }]} />
        <Text style={[styles.sourceTitle, { color: colors.text }]}>
          {card.book.title[lang] ?? card.book.title[DEFAULT_LANGUAGE]}
        </Text>
        <Text style={[styles.sourceAuthor, { color: colors.textSecondary }]}>
          {card.book.author[lang] ?? card.book.author[DEFAULT_LANGUAGE]} · {t('medium.book')}
        </Text>
      </View>

      {/* Action rail */}
      <View style={styles.rail}>
        <View style={styles.railItem}>
          <Animated.View style={{ transform: [{ scale: upvotePop.scale }] }}>
            <Pressable
              onPress={onUpvote}
              accessibilityRole="button"
              accessibilityLabel={t('card.upvote')}
              accessibilityState={{ selected: upvoted }}
              style={[
                styles.railButton,
                upvoted
                  ? { backgroundColor: colors.accent, borderColor: colors.accent }
                  : { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <ChevronUpIcon color={upvoted ? colors.onAccent : colors.text} />
            </Pressable>
          </Animated.View>
          <Text
            style={[
              styles.railLabel,
              { color: upvoted ? colors.accent : colors.textSecondary },
            ]}
          >
            {formatNumber(upvoteCount)}
          </Text>
        </View>

        <View style={styles.railItem}>
          <Animated.View style={{ transform: [{ scale: savePop.scale }] }}>
            <Pressable
              onPress={onSave}
              accessibilityRole="button"
              accessibilityLabel={saved ? t('card.saved') : t('card.save')}
              accessibilityState={{ selected: saved }}
              style={[
                styles.railButton,
                saved
                  ? {
                      backgroundColor: colors.accent,
                      borderColor: colors.accent,
                      shadowColor: dark ? '#5FA8C9' : '#2E6E8E',
                      shadowOpacity: 0.35,
                      shadowRadius: 8,
                      shadowOffset: { width: 0, height: 2 },
                      elevation: 4,
                    }
                  : { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <BookmarkIcon color={saved ? colors.onAccent : colors.text} filled={saved} />
            </Pressable>
          </Animated.View>
          <Text
            style={[
              styles.railLabel,
              { color: saved ? colors.accent : colors.textSecondary },
            ]}
          >
            {saved ? t('card.saved') : t('card.save')}
          </Text>
        </View>
      </View>

      {showHint && (
        <View style={styles.hint} pointerEvents="none">
          <View style={{ opacity: 0.4 }}>
            <ChevronUpIcon size={18} color={colors.text} />
          </View>
          <Text style={[styles.hintLabel, { color: colors.text }]}>{t('reader.nextHint')}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 60,
  },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
  tagLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 12,
    letterSpacing: 0.48,
  },
  bodyWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: 56,
  },
  body: {
    fontFamily: fonts.reading,
    fontSize: 22,
    lineHeight: 34,
  },
  bodyLong: {
    fontSize: 19,
    lineHeight: 29,
  },
  source: {
    paddingRight: 88,
  },
  sourceRule: {
    width: 32,
    height: 2,
    marginBottom: 10,
  },
  sourceTitle: {
    fontFamily: fonts.uiMedium,
    fontSize: 14,
  },
  sourceAuthor: {
    fontFamily: fonts.ui,
    fontSize: 13,
    marginTop: 2,
  },
  rail: {
    position: 'absolute',
    right: 20,
    bottom: 96,
    alignItems: 'center',
    gap: 18,
  },
  railItem: {
    alignItems: 'center',
    gap: 5,
  },
  railButton: {
    width: 48,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  railLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 12,
  },
  hint: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 2,
  },
  hintLabel: {
    fontFamily: fonts.ui,
    fontSize: 12,
    opacity: 0.45,
  },
});
