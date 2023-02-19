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
})
