import { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, ViewToken } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GirihStar } from '@/components/Girih';
import { ChevronLeftIcon } from '@/components/Icons';
import IdeaCard from '@/components/IdeaCard';
import SavedToast from '@/components/Toast';
import { fonts } from '@/constants/app';
import { findBook, type CardRef } from '@/data/cards';
import { DEFAULT_LANGUAGE, type Language } from '@/i18n';
import { useStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

type Page = { key: string; card?: CardRef };

/** Full-screen vertical pager through one chapter's ideas, ending on a completion page. */
export default function ReaderScreen() {
  const params = useLocalSearchParams<{ id: string; c?: string; i?: string }>();
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { markRead, toggleSave, savedIds } = useStore();

  const [pageHeight, setPageHeight] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [hasSwiped, setHasSwiped] = useState(false);
  const [toastId, setToastId] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const book = params.id ? findBook(params.id) : undefined;
  const chapterIndex = Math.max(0, parseInt(params.c ?? '0', 10) || 0);
  const chapter = book?.chapters[chapterIndex];
  const initialIdea = Math.max(0, parseInt(params.i ?? '0', 10) || 0);

  const pages: Page[] = useMemo(() => {
    if (!book || !chapter) return [];
    const ideaPages = chapter.ideas.map((idea, ideaIndex) => ({
      key: idea.id,
      card: { idea, book, chapter, chapterIndex, ideaIndex } satisfies CardRef,
    }));
    return [...ideaPages, { key: `${chapter.id}-done` }];
  }, [book, chapter, chapterIndex]);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    const first = viewableItems[0];
    if (!first || first.index == null) return;
    setPageIndex(first.index);
    if (first.index > 0) setHasSwiped(true);
    const page = first.item as Page;
    if (page.card) markRead(page.card.idea.id);
  }).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const onSaved = useCallback((ideaId: string) => {
    setToastId(ideaId);
    setToastVisible(true);
  }, []);

  const onUndo = useCallback(() => {
    if (toastId && savedIds.includes(toastId)) toggleSave(toastId);
    setToastVisible(false);
  }, [toastId, savedIds, toggleSave]);

  if (!book || !chapter) {
    router.replace('/');
    return null;
  }

  const lang = i18n.language as Language;
  const hasNextChapter = chapterIndex + 1 < book.chapters.length;
  const lastPage = pageIndex >= pages.length - 1;

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
          style={[styles.back, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <ChevronLeftIcon size={20} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerCaption, { color: colors.textSecondary }]} numberOfLines={1}>
          {t('book.chapterN', { n: chapterIndex + 1 })} · {book.title[lang] ?? book.title[DEFAULT_LANGUAGE]}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <View
        style={styles.pager}
        onLayout={(e) => setPageHeight(Math.round(e.nativeEvent.layout.height))}
      >
        {pageHeight > 0 && (
          <FlatList<Page>
            data={pages}
            keyExtractor={(p) => p.key}
            initialScrollIndex={Math.min(initialIdea, pages.length - 1)}
            renderItem={({ item }) =>
              item.card ? (
                <IdeaCard
                  card={item.card}
                  height={pageHeight}
                  showHint={!hasSwiped && item.card.ideaIndex === 0 && pages.length > 1}
                  onSaved={onSaved}
                />
              ) : (
                <View style={[styles.done, { height: pageHeight }]}>
                  <GirihStar size={44} color={colors.accent} strokeWidth={1.6} />
                  <Text style={[styles.doneTitle, { color: colors.text }]}>{t('reader.chapterDone')}</Text>
                  <Text style={[styles.doneCaption, { color: colors.textSecondary }]}>
                    {chapter.title[lang] ?? chapter.title[DEFAULT_LANGUAGE]}
                  </Text>
                  <View style={styles.doneButtons}>
                    {hasNextChapter && (
                      <Pressable
                        onPress={() => router.replace(`/reader/${book.id}?c=${chapterIndex + 1}`)}
                        accessibilityRole="button"
                        style={[styles.cta, { backgroundColor: colors.accent }]}
                      >
                        <Text style={[styles.ctaLabel, { color: colors.onAccent }]}>
                          {t('reader.nextChapter')}
                        </Text>
                      </Pressable>
                    )}
                    <Pressable
                      onPress={() => router.back()}
                      accessibilityRole="button"
                      style={[styles.ghost, { borderColor: colors.accent }]}
                    >
                      <Text style={[styles.ghostLabel, { color: colors.accent }]}>
                        {t('reader.backToBook')}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              )
            }
            pagingEnabled
            decelerationRate="fast"
            showsVerticalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
            getItemLayout={(_, index) => ({ length: pageHeight, offset: pageHeight * index, index })}
          />
        )}

        {/* Peek of the next card's top edge. */}
        {!lastPage && (
          <View
            pointerEvents="none"
            style={[styles.peek, { backgroundColor: colors.surface, borderColor: colors.hairline }]}
          />
        )}

        <SavedToast
          visible={toastVisible}
          onUndo={onUndo}
          onDismiss={() => setToastVisible(false)}
          bottom={Math.max(insets.bottom, 16) + 16}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCaption: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.uiMedium,
    fontSize: 13,
  },
  headerSpacer: {
    width: 40,
  },
  pager: {
    flex: 1,
  },
  peek: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 0,
    height: 14,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 0,
  },
  done: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 12,
  },
  doneTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    marginTop: 10,
  },
  doneCaption: {
    fontFamily: fonts.ui,
    fontSize: 14,
    textAlign: 'center',
  },
  doneButtons: {
    alignSelf: 'stretch',
    gap: 12,
    marginTop: 22,
  },
  cta: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 16,
  },
  ghost: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostLabel: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 16,
  },
});
