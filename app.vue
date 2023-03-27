<script lang="ts" setup>
import { AppConfigInput } from '@nuxt/schema'
import { AppSetup } from './utils/app'
import { ITheme } from './utils/theme'
AppSetup()
const theme = useState<ITheme>('theme.current')
const locale = useState<string>('locale.setting')
const app = useAppConfig() as AppConfigInput

console.warn('app.vue --> app: ', app)
console.warn('app.vue --> locale: ', locale)
console.warn('app.vue --> theme: ', theme)

useHead({
    title: app.name,
    titleTemplate: '%s',
    meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
            key: 'description',
            name: 'description',
            content: 'Ragnarok Online Visual Simulator for ROGGT',
        },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
})
</script>

<template>
    <Html :class="`${theme === 'dark' ? 'dark' : ''}`" :lang="`${locale}`">
        <Body
            class="antialiased duration-300 transition-colors text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-900"
        >
            <NuxtLayout>
                <NuxtLoadingIndicator :height="5" :duration="3000" :throttle="400" />
                <NuxtPage />
            </NuxtLayout>
        </Body>
    </Html>
</template>
