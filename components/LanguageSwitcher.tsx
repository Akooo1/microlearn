import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { fonts } from '@/constants/app';
import { LANGUAGES, setLanguage } from '@/i18n';
import { useTheme } from '@/lib/theme';

/** Onboarding variant: pill chips. */
export function LanguageChips() {
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      {LANGUAGES.map((lng) => {
        const active = i18n.language === lng;
        return (
          <Pressable
            key={lng}
            onPress={() => setLanguage(lng)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.chip,
              { borderColor: colors.border },
              active && { backgroundColor: colors.accent, borderColor: colors.accent },
            ]}
          >
            <Text
              style={[
                styles.chipLabel,
                { color: active ? colors.onAccent : colors.text },
              ]}
            >
              {t(`languages.${lng}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Profile variant: 3-column segmented control. */
export function LanguageSegmented() {
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={[styles.track, { backgroundColor: colors.track }]}>
      {LANGUAGES.map((lng) => {
        const active = i18n.language === lng;
        return (
          <Pressable
            key={lng}
            onPress={() => setLanguage(lng)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.segment,
              active && {
                backgroundColor: colors.surface,
                shadowColor: '#1A1A1A',
                shadowOpacity: 0.08,
                shadowRadius: 3,
                shadowOffset: { width: 0, height: 1 },
                elevation: 2,
              },
            ]}
          >
            <Text
              style={[
                active ? styles.segmentLabelActive : styles.segmentLabel,
                { color: active ? colors.text : colors.textSecondary },
              ]}
            >
              {t(`languages.${lng}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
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
  chipLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
  },
  track: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 9,
    borderRadius: 11,
  },
  segmentLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 14,
  },
  segmentLabelActive: {
    fontFamily: fonts.uiSemiBold,
    fontSize: 14,
  },
});
