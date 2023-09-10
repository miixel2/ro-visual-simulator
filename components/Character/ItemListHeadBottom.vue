<template>
    <ul class="ul-item-list">
        <li
            v-for="item in items"
            v-show="item.name.toLowerCase().includes(itemFilter.toLowerCase())"
            :key="item.id"
            class="li-item"
        >
            <img
                :id="item.id.toString()"
                v-lazy="{ src: `${dpImgUrl}/${item.id}.png`, delay: 500 }"
                class="img-item"
                :class="{
                    'item-selected': item.id === character.headgearBottomId,
                    'item-disabled': item.viewId === 0,
                }"
                :viewId="item.viewId"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                :alt="item.name"
                :title="item.name"
                :name="item.name"
                @click="clickItem($event)"
            />
        </li>
    </ul>
</template>

<script lang="ts" setup>
import headLow from '@/static/data/costume/headlow.json'
import { useCharacterStore } from '~/stores/character'
const props = defineProps(['itemFilter'])
const { character, SAVE_HEADGEAR_BOTTOM, SAVE_HEADGEAR_BOTTOM_ID, SAVE_HEADGEAR_BOTTOM_NAME } = useCharacterStore()
const config = useRuntimeConfig()

const dpImgUrl = config.public.itemUrl
const items = headLow.items
const active = false

const clickItem = (event: any) => {
    SAVE_HEADGEAR_BOTTOM(parseInt(event.target.getAttribute('viewId')))
    SAVE_HEADGEAR_BOTTOM_ID(parseInt(event.target.getAttribute('id')))
    SAVE_HEADGEAR_BOTTOM_NAME(event.target.getAttribute('name'))
}
</script>

<style scoped>
.ul-item-list {
    list-style: none;
    padding-top: 2px;
    padding-left: 1rem;
}

.li-item {
    float: left;
    width: 32px;
    height: 32px;
    background: url('@/assets/img/interface/item-bg.png');
}

.img-item {
    width: 24px;
    height: 24px;
    display: block;
    margin-left: auto;
    margin-right: auto;
}

.item-selected {
    border: 2px dashed #0d6efd;
    border-radius: 5px;
    filter: contrast(105%) brightness(110%);
}

.item-disabled {
    opacity: 0.5;
    background: url('@/assets/img/interface/forbidden_item.png');
}
</style>
