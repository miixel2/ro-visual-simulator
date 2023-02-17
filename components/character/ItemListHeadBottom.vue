<template>
    <ul class="ul-item-list">
        <li
            v-for="item in items"
            v-show="item.name.toLowerCase().includes(item - filter.toLowerCase())"
            :key="item.id"
            class="li-item"
        >
            <img
                :id="item.id"
                v-lazy="{ src: `${dp_img_url}/${item.id}.png` }"
                class="img-item"
                :class="{
                    'item-selected': parseInt(item.id) === $store.state.headgear_bottom_id,
                    'item-disabled': parseInt(item.viewId) === 0,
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

<script lang="ts">
import { mapMutations } from 'vuex'
import headLow from '@/static/data/costume/headlow.json'
export default defineComponent({
    name: 'ItemListHeadBottom',
    props: defineProps(['item-filter']),
    data() {
        return {
            dp_img_url: process.env.VUE_APP_ITEM_URL,
            items: headLow.items,
            active: false,
        }
    },
    methods: {
        ...mapMutations(['SAVE_HEADGEAR_BOTTOM', 'SAVE_HEADGEAR_BOTTOM_ID', 'SAVE_HEADGEAR_BOTTOM_NAME']),
        clickItem(event: any) {
            this.SAVE_HEADGEAR_BOTTOM(parseInt(event.target.getAttribute('viewId')))
            this.SAVE_HEADGEAR_BOTTOM_ID(parseInt(event.target.getAttribute('id')))
            this.SAVE_HEADGEAR_BOTTOM_NAME(event.target.getAttribute('name'))
        },
    },
})
</script>

<style scoped>
.ul-item-list {
    list-style: none;
}

.li-item {
    float: left;
    width: 32px;
    height: 32px;
    background: url('~@/assets/img/interface/item-bg.png');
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
    background: url('~@/assets/img/interface/forbidden_item.png');
}
</style>
