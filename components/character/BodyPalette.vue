<template>
    <div class="container-body-palette">
        <h6>{{ $t('clothesColor') }}</h6>
        <ul class="ul-body-palette-list">
            <li
                v-for="(palette, index) in body_palette_list"
                :id="palette.id.toString()"
                :key="index"
                class="li-body-palette btn btn-outline-primary"
                :class="{ active: palette.id === $store.state.character.bodyPalette }"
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

<script lang="ts">
import { mapMutations } from 'vuex'

export default defineComponent({
    name: 'BodyPallet',
    data() {
        return {
            body_palette_list: [
                {
                    id: 0,
                    name: 'regular',
                },
                {
                    id: 1,
                    name: 'blue',
                },
                {
                    id: 2,
                    name: 'red',
                },
                {
                    id: 3,
                    name: 'green',
                },
            ],
        }
    },
    methods: {
        ...mapMutations(['SAVE_BODY_PALETTE']),
        clickBodyPalette(event: Event) {
            const target = event.target as HTMLElement
            this.SAVE_BODY_PALETTE(target.getAttribute('id'))
        },
    },
})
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
