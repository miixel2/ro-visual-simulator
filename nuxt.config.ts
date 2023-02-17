export default defineNuxtConfig({
    // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
    ssr: false,
    // Global page headers: https://go.nuxtjs.dev/config-head
    app: {
        head: {
            title: 'ro-visual-simulator',
            htmlAttrs: {
                lang: 'en',
            },
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'format-detection', content: 'telephone=no' },
            ],
            link: [{ rel: 'icon', type: 'image/x-icon', href: 'public/favicon.ico' }],
        },
    },

    // Global CSS: https://go.nuxtjs.dev/config-css
    css: ['~/assets/css/main.css'],
    postcss: {
        plugins: {
            tailwindcss: {},
            autoprefixer: {},
        },
    },
    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: ['~/plugins/i18n.ts'],

    imports: {
        dirs: ['stores'],
    },
    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        '@nuxtjs/tailwindcss',
        '@nuxtjs/device',
        '@vueuse/nuxt',
        '@nuxtjs/i18n',
        [
            '@pinia/nuxt',
            {
                autoImports: ['defineStore', 'acceptHMRUpdate'],
            },
        ],
    ],
    i18n: {
        locales: ['en', 'th'],
        defaultLocale: process.env.VUE_APP_I18N_LOCALE || 'en',
        vueI18n: {
            fallbackLocale: 'en',
            messages: {
                en: require('./locales/en.json'),
                th: require('./locales/th.json'),
            },
        },
    },
    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {},

    typescript: {
        strict: true,
    },

    devServerHandlers: [],
})
