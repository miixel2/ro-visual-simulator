<template>
    <img id="charImage" :src="imgSrc" alt="character" />
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { useFetch, useRuntimeConfig } from 'nuxt/app'
import { useCharacterStore } from '~/stores/character'
const config = useRuntimeConfig()
const baseApiUrl = config.public.apiUrl
const apiKey = config.public.apiKey
const character = useCharacterStore()
let imgSrc = ''

watch(character.character, () => requestCharacter())

onMounted(() => {
    requestCharacter()
})

const requestCharacter = async () => {
    const char = JSON.stringify(character.getCharacter)
    const url = `${baseApiUrl}&accesstoken=${apiKey}`
    console.log('Get Character from: ' + url)
    await useFetch(url, {
        method: 'POST',
        body: char,
        headers: {
            'Content-Type': 'application/vnd.api+json',
        },
    })
        .then((response) => response.data)
        .then((data: any) => {
            const element = document.getElementById('charImage')
            if (element) {
                const charImage = element as HTMLImageElement
                imgSrc = URL.createObjectURL(data.value)
                charImage.src = imgSrc
            }
        })
        .catch((error: any) => {
            console.log('There has been a problem with character fetch operation: ' + error.message)
        })
    localStorage.setItem('character', char)
}
</script>

<style></style>
