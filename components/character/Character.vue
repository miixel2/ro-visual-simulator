<template>
    <img id="charImage" v-lazy="{ src: img_src }" alt="character" />
</template>

<script lang="ts">
import { mapState } from 'vuex'
import { AxiosResponse } from 'axios'
const $api = useNuxtApp()
export default defineComponent({
    name: 'JobCharacter',
    data() {
        return {
            img_src: '',
        }
    },
    computed: {
        ...mapState({
            character: (state: any) => state.character,
        }),
    },
    watch: {
        '$store.state.character': {
            deep: true,
            handler: 'requestCharacter',
        },
    },
    methods: {
        async requestCharacter() {
            const char = JSON.stringify(this.character)
            await $api.zrenderer
                .getCharacter(char)
                .then((response: AxiosResponse) => {
                    this.img_src = URL.createObjectURL(response.data.blob())
                })
                .error((error: any) => {
                    console.log('There has been a problem with character fetch operation: ' + error.message)
                })
            localStorage.setItem('character', char)
        },
    },
})
</script>

<style></style>
