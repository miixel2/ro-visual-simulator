declare global {
    namespace NodeJS {
        interface ProcessEnv {
            NODE_ENV: 'development' | 'production' | 'test'
            NUXT_APP_NAME: string
            NUXT_APP_API_URL: string
            NUXT_APP_API_KEY: string
            NUXT_APP_ITEM_URL: string
            NUXT_APP_AUTHOR_GITHUB_LINK: string
            NUXT_APP_PROJECT_GITHUB_LINK: string
            NUXT_APP_PROJECT_SPONSE_LINK: string
            NUXT_APP_I18N_LOCALE: string
            NUXT_APP_I18N_FALLBACK_LOCALE: string
            NUXT_APP_I18N_SUPPORTED_LOCALE: string
            NUXT_APP_LOGO_URL: string
        }
    }
}

export {}
