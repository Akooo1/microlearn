import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import { fonts } from '@/constants/app';
import { useTheme } from '@/lib/theme';

interface Props {
  visible: boolean;
  onUndo: () => void;
  onDismiss: () => void;
  /** Distance from the bottom of the screen. */
  bottom?: number;
}

/** "Added to Saved" pill with an undo action; auto-dismisses after ~3s. */
export default function SavedToast({ visible, onUndo, onDismiss, bottom = 24 }: Props) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
    if (visible) {
      timer.current = setTimeout(onDismiss, 3000);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [visible, onDismiss, opacity]);

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.toast,
        { bottom, backgroundColor: colors.toastBg, opacity },
      ]}
    >
      <Text style={[styles.message, { color: colors.toastText }]}>{t('toast.savedMessage')}</Text>
      <Pressable onPress={onUndo} accessibilityRole="button" hitSlop={10}>
        <Text style={[styles.undo, { color: colors.toastAction }]}>{t('toast.undo')}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  message: {
    fontFamily: fonts.ui,
    fontSize: 13,
  },
  undo: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 13,
  },
});
