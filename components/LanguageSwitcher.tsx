import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { colors } from '@/constants/app';
import { LANGUAGES, setLanguage } from '@/i18n';

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <View style={styles.row}>
      {LANGUAGES.map((lng) => {
        const active = i18n.language === lng;
        return (
          <Pressable
            key={lng}
            onPress={() => setLanguage(lng)}
            style={[styles.option, active && styles.optionActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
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
    gap: 8,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  optionActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  label: {
    fontSize: 15,
    color: colors.text,
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
