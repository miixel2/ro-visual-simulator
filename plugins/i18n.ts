import { createI18n } from 'vue-i18n'

const i18n = createI18n({
    locale: process.env.NUXT_APP_I18N_LOCALEF || 'en',
    fallbackLocale: process.env.NUXT_APP_I18N_FALLBACK_LOCALE || 'en',
})
export default i18n
