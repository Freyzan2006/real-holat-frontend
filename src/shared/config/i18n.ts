// shared/config/i18n.ts
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import ru from '../locales/ru.json'
import uz from '../locales/uz.json'
import en from '../locales/en.json'

i18n.use(initReactI18next).init({
  lng: 'ru',
  fallbackLng: 'en',
  resources: {
    ru: { translation: ru },
    en: { translation: en },
    uz: { translation: uz },
  },
})

export default i18n