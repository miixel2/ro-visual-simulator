<template>
    <div>
        <slot name="app-before" />
        <div id="app-before"></div>
        <div class="flex flex-col min-h-screen">
            <slot name="header">
                <PageNavbar :logo-image="logoUrl" :logo-image-alt="logoAlt" :project-name="projectName" />
            </slot>
            <div class="flex-1 w-full flex flex-col">
                <div class="relative flex-1 flex flex-col mx-auto max-w-8xl w-full h-full">
                    <slot />
                </div>
            </div>
            <slot name="footer">
                <PageFooter :project-git="projectGit" :author-git="authorGit" :project-name="projectName" />
            </slot>
        </div>
        <slot name="app-after" />
        <div id="app-after"></div>
    </div>
</template>

<script lang="ts" setup>
const logoUrl = process.env.VUE_APP_LOGO_URL
const logoAlt = process.env.VUE_APP_NAME
const projectName = process.env.VUE_APP_NAME
const projectGit = process.env.VUE_APP_PROJECT_GITHUB_LINK
const authorGit = process.env.VUE_APP_AUTHOR_GITHUB_LINK
</script>
