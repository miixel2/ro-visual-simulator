<template>
    <div class="container-hair-color">
        <ul class="ul-hair-color">
            <li v-for="(color, index) in colors" :key="index" class="li-hair-color">
                <img
                    :id="color.id"
                    :src="getImgAssets(`color${color.id}_off.png`)"
                    :alt="color.name"
                    class="img-hair-color"
                    @click="clickHairColor($event)"
                    @mouseover="overHairColor($event)"
                    @mouseleave="leaveHairColor($event)"
                />
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character'
import hairColor from '@/static/data/character/haircolor.json'
import { getImgAssets } from '~/composables/useAssets'

const { SAVE_HAIR_COLOR } = useCharacterStore()
let active: any
const colors = hairColor.colors

const clickHairColor = (event: Event) => {
    if (event) {
        const target = event.target as HTMLImageElement
        if (active) {
            const activeTarget = (active as Event).target as HTMLImageElement
            if (activeTarget) {
                activeTarget.src = getImgAssets(`color${activeTarget.id}_off.png`)
            }
        }
        active = event
        target.src = getImgAssets(`color${target.id}_press.png`)
        setTimeout(function () {
            target.src = getImgAssets(`color${target.id}_on.png`)
        }, 200)
        SAVE_HAIR_COLOR(parseInt(target.id))
    }
}
const overHairColor = (event: Event) => {
    if (event && active) {
        const target = event.target as HTMLImageElement
        const activeTarget = active.target as HTMLImageElement
        if (activeTarget.id !== target.id) {
            target.src = getImgAssets(`color${target.id}_off.png`)
        }
    }
}
const leaveHairColor = (event: Event) => {
    if (event && active) {
        const target = event.target as HTMLImageElement
        const activeTarget = active.target as HTMLImageElement
        if (activeTarget.id !== target.id) {
            target.src = getImgAssets(`color${target.id}_off.png`)
        }
    }
}
</script>

<style scoped>
.ul-hair-color {
    list-style: none;
}

.li-hair-color {
    float: left;
    margin: 5px;
}
</style>
