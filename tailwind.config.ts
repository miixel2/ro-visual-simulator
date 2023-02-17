import type { Config } from 'tailwindcss'
export default <Partial<Config>>{
    content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './nuxt.config.{js,ts}',
        './app.vue',
    ],
    theme: {
        extend: {
            transitionProperty: {
                flow: 'background-position',
            },
            backgroundSize: {
                flow: '400% auto',
            },
            backgroundImage: {
                'nuxt-gradient': 'linear-gradient(30deg,#475569,#475569 25%,#0007dc 50%,#5400dc 75%,#dc00bf)',
            },
        },
    },
}
