declare global {
    namespace NodeJS {
        interface ProcessEnv {
            NODE_ENV: 'development' | 'production' | 'test'
            VUE_APP_NAME: string
            VUE_APP_API_URL: string
            VUE_APP_API_KEY: string
            VUE_APP_ITEM_URL: string
            VUE_APP_AUTHOR_GITHUB_LINK: string
            VUE_APP_PROJECT_GITHUB_LINK: string
            VUE_APP_PROJECT_SPONSE_LINK: string
            VUE_APP_I18N_LOCALE: string
            VUE_APP_I18N_FALLBACK_LOCALE: string
            VUE_APP_I18N_SUPPORTED_LOCALE: string
            VUE_APP_LOGO_URL: string
        }
    }
}

export {}
