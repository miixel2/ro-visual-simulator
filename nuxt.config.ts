import UnpluginComponentsVite from 'unplugin-vue-components/vite'
import IconsResolver from 'unplugin-icons/resolver'

export default defineNuxtConfig({
    // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
    ssr: false,

    typescript: {
        strict: true,
        typeCheck: true,
    },
    // Global page headers: https://go.nuxtjs.dev/config-head
    // Global CSS: https://go.nuxtjs.dev/config-css
    css: ['~/assets/sass/vendor.scss', '~/assets/sass/app.scss'],

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: ['~/plugins/navbar.ts'],

    imports: {
        dirs: ['stores'],
    },

    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        'unplugin-icons/nuxt',
        '@intlify/nuxt3',
        '@pinia/nuxt',
        '@nuxt/content',
        '@nuxtjs/device',
        '@vueuse/nuxt',
        '@nuxtjs/i18n',
        'nuxt-windicss',
    ],
    // auto import components
    components: true,

    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: { transpile: ['@headlessui/vue'] },

    devServerHandlers: [],

    // app config
    app: {
        // global transition
        pageTransition: { name: 'page', mode: 'out-in' },
        layoutTransition: { name: 'layout', mode: 'out-in' },
    },

    // vite plugins
    vite: {
        plugins: [
            UnpluginComponentsVite({
                dts: true,
                resolvers: [
                    IconsResolver({
                        prefix: 'Icon',
                    }),
                ],
            }),
        ],
    },

    // localization - i18n config
    intlify: {
        localeDir: 'locales',
        vueI18n: {
            locale: 'en',
            fallbackLocale: 'en',
            availableLocales: ['th', 'en'],
        },
    },

    // content
    content: {
        documentDriven: true,
        markdown: {
            mdc: true,
        },
        highlight: {
            theme: 'github-dark',
        },
    },

    // pinia
    pinia: {
        autoImports: [
            // automatically imports `defineStore`
            'defineStore', // import { defineStore } from 'pinia'
            ['defineStore', 'definePiniaStore'], // import { defineStore as definePiniaStore } from 'pinia'
        ],
    },

    // Environment variables
    runtimeConfig: {
        public: {
            name: process.env.NUXT_APP_NAME || 'Ro Visual Simulator',
            apiUrl: process.env.NUXT_APP_API_URL || 'http://rovis.miixel2.com/api',
            apiKey: process.env.NUXT_APP_API_KEY || 'iaj9kosn8noevx3p3g7jn7wqot4girhi',
            itemUrl: process.env.NUXT_APP_ITEM_URL || 'https://static.divine-pride.net/images/items/item',
            authorGithubLink: process.env.NUXT_APP_AUTHOR_GITHUB_LINK || 'https://github.com/miixel2',
            projectGithubLink:
                process.env.NUXT_APP_PROJECT_GITHUB_LINK || 'https://github.com/miixel2/ro-visual-simulator',
            projectSponsorLink: process.env.NUXT_APP_PROJECT_SPONSOR_LINK || '',
            i18nLocale: process.env.NUXT_APP_I18N_LOCALE || 'th',
            i18nFallbackLocale: process.env.NUXT_APP_I18N_FALLBACK_LOCALE || 'en',
            i18nSupportedLocale: process.env.NUXT_APP_I18N_SUPPORTED_LOCALE || 'th,en',
            logoUrl: process.env.NUXT_APP_LOGO_URL || '',
        },
    },
})
