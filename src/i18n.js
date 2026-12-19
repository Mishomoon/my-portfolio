import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import english from './locales/en/translation-en.json'
import finnish from './locales/fi/translation-fi.json'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: english },
      fi: { translation: finnish }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n