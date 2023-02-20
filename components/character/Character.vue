<template>
    <img id="charImage" :src="imgSrc" alt="character" />
</template>

<script lang="ts" setup>
import { AxiosResponse } from 'axios'
import { useCharacterStore } from '~/stores/character'

const character = useCharacterStore()
const $api = useNuxtApp()
let imgSrc = ''

watch(character.character, () => requestCharacter())

const requestCharacter = async () => {
    const char = JSON.stringify(character.getCharacter)
    await $api.zrenderer
        .getCharacter(char)
        .then((response: AxiosResponse) => {
            imgSrc = URL.createObjectURL(response.data.blob())
        })
        .error((error: any) => {
            console.log('There has been a problem with character fetch operation: ' + error.message)
        })
    localStorage.setItem('character', char)
}
</script>

<style></style>
