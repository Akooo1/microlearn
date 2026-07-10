import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ru from './locales/ru.json';
import uz from './locales/uz.json';

export const LANGUAGES = ['uz', 'ru', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'uz';

const LANGUAGE_STORAGE_KEY = 'fikr.language';

function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

async function detectInitialLanguage(): Promise<Language> {
  const stored = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY).catch(() => null);
  if (isLanguage(stored)) return stored;
  const deviceLanguage = getLocales()[0]?.languageCode;
  return isLanguage(deviceLanguage) ? deviceLanguage : DEFAULT_LANGUAGE;
}

export async function initI18n(): Promise<void> {
  if (i18n.isInitialized) return;
  const lng = await detectInitialLanguage();
  await i18n.use(initReactI18next).init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en },
    },
    lng,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
  });
}

export async function setLanguage(lng: Language): Promise<void> {
  await i18n.changeLanguage(lng);
  await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lng).catch(() => {});
}

/** Localized digit grouping: "1 284" for uz/ru (narrow space), "1,284" for en. */
export function formatNumber(n: number, lng?: string): string {
  const separator = (lng ?? i18n.language) === 'en' ? ',' : ' ';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

export default i18n;
