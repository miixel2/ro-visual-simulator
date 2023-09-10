<template>
    <div>
        <div>
            <img
                v-lazy="{ src: turnLeftSrc, delay: 500 }"
                class="mx-1 min_turn"
                alt="turnLeftSrc"
                @click="turnHeadLeft($event)"
            />
            <img
                v-lazy="{ src: turnRightSrc, delay: 500 }"
                class="mx-1 min_turn"
                alt="turnRightSrc"
                @click="turnHeadRight($event)"
            />
        </div>
        <div>
            <img v-lazy="{ src: turnLeftSrc, delay: 500 }" class="mx-1" alt="turnLeftSrc" @click="turnLeft($event)" />
            <img
                v-lazy="{ src: turnRightSrc, delay: 500 }"
                class="mx-1"
                alt="turnRightSrc"
                @click="turnRight($event)"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '~/stores/character'
import { getImgAssets } from '~/composables/useAssets'

const { character, SAVE_CHARACTER_POSITION, SAVE_CHARACTER_HEAD } = useCharacterStore()
const btLeftNormal = getImgAssets('interface/bt_leftturn_normal.png')
const btRightNormal = getImgAssets('interface/bt_rightturn_normal.png')
const btLeftPress = getImgAssets('interface/bt_leftturn_press.png')
const btRightPress = getImgAssets('interface/bt_rightturn_press.png')

let turnLeftSrc = btLeftNormal
let turnRightSrc = btRightNormal

const turnLeft = (_event: any) => {
    turnLeftSrc = btLeftPress
    setTimeout(() => {
        turnLeftSrc = btLeftNormal
    }, 250)
    SAVE_CHARACTER_POSITION('left')
}
const turnRight = (_event: any) => {
    turnRightSrc = btRightPress
    setTimeout(() => {
        turnRightSrc = btRightNormal
    }, 250)
    SAVE_CHARACTER_POSITION('right')
}
const turnHeadLeft = (_event: any) => {
    SAVE_CHARACTER_HEAD('left')
}
const turnHeadRight = (_event: any) => {
    SAVE_CHARACTER_HEAD('right')
}
</script>

<style scoped>
.min_turn {
    width: 15px;
}
</style>
