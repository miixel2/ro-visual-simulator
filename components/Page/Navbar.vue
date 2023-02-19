<template>
    <nav class="navbar navbar-expand-lg navbar-dark navbar-inner">
        <div class="container-fluid">
            <NuxtLink to="/" class="navbar-brand">
                {{ projectName }}
            </NuxtLink>
            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>
            <div id="navbarSupportedContent" class="collapse navbar-collapse">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li class="nav-item mx-2">
                        <NuxtLink to="/" class="nav-link">{{ $t('home') }}</NuxtLink>
                    </li>
                    <li class="nav-item mx-2">
                        <NuxtLink to="/about" class="nav-link">{{ $t('about') }}</NuxtLink>
                    </li>
                </ul>
                <ul>
                    <li class="navbar-nav ms-auto mb-2 mb-lg-0">
                        <LanguageSwitcher />
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>

<script lang="ts" setup>
const props = defineProps(['logoImage', 'logoImageAlt', 'projectName'])
</script>

<style scoped>
.navbar-inner {
    background: transparent;
}

.navbar-brand {
    color: #fff !important;
    font-weight: 500;
    border-bottom: 1px solid #fff;
}

.nav-link {
    font-size: 1.1em;
}

.navbar-brand {
    border-bottom: none !important;
}
</style>
