<template>
    <select class="form-select language_select" @change="switchLocale($event)">
        <option
            v-for="locale in locales"
            :key="locale"
            :value="locale"
            :selected="locale === current_language"
            class="language_option"
        >
            {{ locale }}
        </option>
    </select>
</template>

<script lang="ts">
export default {
    name: 'LocaleSwitcher',
    data() {
        return {
            locales: process.env.VUE_APP_I18N_SUPPORTED_LOCALE.split(','),
            current_language: 'th',
        }
    },
    mounted() {
        this.loadLanguageFromLocalStorage()
    },
    methods: {
        switchLocale(event) {
            const locale = event.target.value
            if (this.$i18n.locale !== locale) {
                this.$i18n.locale = locale
                localStorage.setItem('current_language', locale)
            }
        },
        loadLanguageFromLocalStorage() {
            const language = localStorage.getItem('current_language')

            if (language != null && this.$i18n.locale !== language) {
                this.current_language = language
                this.$i18n.locale = language
            }
        },
    },
}
</script>

<style scoped>
.language_select,
.language_option {
    text-transform: uppercase;
}

.language_select {
    background-color: rgba(255, 255, 255, 0.5) !important;
    border: none;
    color: #fff;
    -webkit-appearance: none;
    -moz-appearance: none;
}

.language_option {
    color: black;
}
</style>
