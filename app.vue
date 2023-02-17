<template>
    <div class="container-content">
        <NavBar :logo-image="logo_url" :logo-image-alt="logo_alt" :project-name="project_name" />
        <router-view />
        <PageFooter :project-git="project_git" :author-git="author_git" :project-name="project_name" />
    </div>
</template>

<script lang="ts">
import NavBar from '@/components/layout/Navbar.vue'
import PageFooter from '@/components/layout/Footer.vue'

export default defineComponent({
    components: {
        NavBar,
        PageFooter,
    },
    data() {
        return {
            logo_url: process.env.VUE_APP_LOGO_URL,
            logo_alt: process.env.VUE_APP_NAME,
            project_name: process.env.VUE_APP_NAME,
            project_git: process.env.VUE_APP_PROJECT_GITHUB_LINK,
            author_git: process.env.VUE_APP_AUTHOR_GITHUB_LINK,
        }
    },
})
</script>

<style scoped>
.container-content {
    background: url('/assets/img/interface/background.jpg');
    background-size: cover;
}
</style>
>
