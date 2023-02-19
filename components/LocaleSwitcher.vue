<!--<template>-->
<!--    <select class="form-select language_select" @change="switchLocale($event)">-->
<!--        <option-->
<!--            v-for="locale in availableLocales"-->
<!--            :key="locale.code"-->
<!--            :value="locale.code"-->
<!--            :selected="locale.code === current_language"-->
<!--            class="language_option"-->
<!--        >-->
<!--            {{ locale.code }}-->
<!--        </option>-->
<!--    </select>-->
<!--</template>-->

<!--<script lang="ts">-->
<!--import { LocaleObject } from 'vue-i18n-routing'-->

<!--const { locale, locales } = useI18n()-->
<!--const switchLocalePath = useSwitchLocalePath()-->

<!--export default defineComponent({-->
<!--    name: 'LocaleSwitcher',-->
<!--    data() {-->
<!--        return {-->
<!--            locales: (locales.value as LocaleObject[]).filter((locale) => locale.code !== locale.value), // process.env.VUE_APP_I18N_SUPPORTED_LOCALE.split(','),-->
<!--            current_language: locale,-->
<!--        }-->
<!--    },-->
<!--    computed: {-->
<!--        availableLocales() {-->
<!--            return (locales.value as LocaleObject[]).filter((locale) => locale.code !== locale.value)-->
<!--        },-->
<!--    },-->
<!--    mounted() {-->
<!--        this.loadLanguageFromLocalStorage()-->
<!--    },-->
<!--    methods: {-->
<!--        switchLocale(event: any) {-->
<!--            const locale = event.target.value-->
<!--            if (this.$i18n.locale !== locale) {-->
<!--                switchLocalePath(locale)-->
<!--                // this.$i18n.locale = locale-->
<!--                localStorage.setItem('current_language', locale)-->
<!--            }-->
<!--        },-->
<!--        loadLanguageFromLocalStorage() {-->
<!--            const language = localStorage.getItem('current_language')-->

<!--            if (language != null && this.$i18n.locale !== language) {-->
<!--                this.current_language = language-->
<!--                switchLocalePath(language)-->
<!--                // this.$i18n.locale = language-->
<!--            }-->
<!--        },-->
<!--    },-->
<!--})-->
<!--</script>-->

<!--<style scoped>-->
<!--.language_select,-->
<!--.language_option {-->
<!--    text-transform: uppercase;-->
<!--}-->

<!--.language_select {-->
<!--    background-color: rgba(255, 255, 255, 0.5) !important;-->
<!--    border: none;-->
<!--    color: #fff;-->
<!--    -webkit-appearance: none;-->
<!--    -moz-appearance: none;-->
<!--}-->

<!--.language_option {-->
<!--    color: black;-->
<!--}-->
<!--</style>-->
