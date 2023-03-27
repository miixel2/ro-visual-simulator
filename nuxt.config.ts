import UnpluginComponentsVite from 'unplugin-vue-components/vite'
import IconsResolver from 'unplugin-icons/resolver'

// https://v3.nuxtjs.org/docs/directory-structure/nuxt.config
export default defineNuxtConfig({
    // server side rendering mode
    ssr: true,

    // typescripts
    typescript: {
        strict: true,
        typeCheck: true,
    },

    // css
    css: ['~/assets/sass/vendor.scss', '~/assets/sass/app.scss'],

    // plugins
    plugins: ['~/plugins/navbar.ts', '~/plugins/i18n.ts'],

    // build
    build: {
        transpile: ['@headlessui/vue'],
    },

    // modules
    modules: ['unplugin-icons/nuxt', '@intlify/nuxt3', '@pinia/nuxt', '@nuxt/content', '@vueuse/nuxt', 'nuxt-windicss'],

    // experimental features
    experimental: {
        reactivityTransform: false,
    },

    // auto import components
    components: true,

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

    // app config
    app: {
        // global transition
        pageTransition: { name: 'page', mode: 'out-in' },
        layoutTransition: { name: 'layout', mode: 'out-in' },
    },

    // localization - i18n config
    intlify: {
        localeDir: 'locales',
        vueI18n: {
            locale: 'th',
            fallbackLocale: 'th',
            availableLocales: ['th', 'en'],
        },
    },

    // vueuse
    vueuse: {
        ssrHandlers: true,
    },

    // windicss
    windicss: {
        analyze: {
            analysis: {
                interpretUtilities: false,
            },
            server: {
                port: 4000,
                open: false,
            },
        },
        scan: true,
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
    // Environment variables
    runtimeConfig: {
        public: {
            name: process.env.NUXT_APP_NAME || 'Ro Simulator',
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
