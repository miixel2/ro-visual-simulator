<template>
    <div class="container-body-palette">
        <h6>{{ $t('clothesColor') }}</h6>
        <ul class="ul-body-palette-list">
            <li
                v-for="(palette, index) in bodyPalettes"
                :id="palette.id.toString()"
                :key="index"
                class="li-body-palette btn btn-outline-primary"
                :class="{ active: palette.id === character.bodyPalette }"
                :title="palette.name"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                @click="clickBodyPalette($event)"
            >
                {{ palette.id }}
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup>
import bodyPalette from '@/static/data/character/bodypalette.json'
import { useCharacterStore } from '@/stores/character'

const { character, SAVE_BODY_PALETTE } = useCharacterStore()
const bodyPalettes = bodyPalette.palettes

const clickBodyPalette = (event: Event) => {
    const target = event.target as HTMLElement
    const id = target.getAttribute('id')
    if (id) {
        SAVE_BODY_PALETTE(parseInt(id))
    }
}
</script>

<style scoped>
.ul-body-palette-list {
    list-style: none;
}
.li-body-palette {
    float: left;
    padding: 2px 8px;
    margin: 4px;
}
</style>
