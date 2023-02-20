<template>
    <div class="container-content">
        <Home />
    </div>
</template>

<script lang="ts" setup>
import Home from '~/pages/home.vue'

definePageMeta({
    layout: 'page',
})
</script>

<style scoped>
.container-content {
    background: url('@/assets/img/interface/background.jpg');
    background-size: cover;
}
</style>
>
