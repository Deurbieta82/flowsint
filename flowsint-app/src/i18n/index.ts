import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en/common.json'
import it from './locales/it/common.json'
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  applyDocumentLanguage,
  detectInitialLanguage,
  normalizeLanguage,
  storeLanguage,
  type SupportedLanguage
} from './language'

const initialLanguage = detectInitialLanguage()

i18n.use(initReactI18next).init({
  resources: {
    en: { common: en },
    it: { common: it }
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...SUPPORTED_LANGUAGES],
  ns: ['common'],
  defaultNS: 'common',
  interpolation: {
    // React already escapes values.
    escapeValue: false
  }
})

applyDocumentLanguage(initialLanguage)

i18n.on('languageChanged', (language) => {
  const normalized = normalizeLanguage(language)
  applyDocumentLanguage(normalized)
  storeLanguage(normalized)
})

/** Switches the active language and persists the choice. */
export function changeLanguage(language: SupportedLanguage): Promise<unknown> {
  return i18n.changeLanguage(language)
}

export default i18n
