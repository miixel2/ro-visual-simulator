<template>
    <ul class="ul-item-list">
        <li
            v-for="item in items"
            v-show="item.name.toLowerCase().includes(item_filter.toLowerCase())"
            :key="item.id"
            class="li-item"
        >
            <img
                :id="item.id"
                :src="'https://static.divine-pride.net/images/items/item/' + item.id + '.png'"
                class="img-item"
                :class="{
                    'item-selected': parseInt(item.id) === $store.state.garment_id,
                    'item-disabled': parseInt(item.viewID) === 0,
                }"
                :viewID="item.viewID"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                :alt="$t('it_' + item.id)"
                :title="$t('it_' + item.id)"
                @click="clickItem($event)"
            />
        </li>
    </ul>
</template>

<script>
import { mapMutations } from 'vuex'

export default {
    name: 'ItemListGarment',
    props: ['item_filter'],
    data() {
        return {
            items: [
                { id: 0, name: 'X', viewID: 0 },
                { id: 20765, name: this.$i18n.t('it_20765'), viewID: 1 },
                { id: 20512, name: this.$i18n.t('it_20512'), viewID: 2 },
                { id: 20521, name: this.$i18n.t('it_20521'), viewID: 2 },
                { id: 20764, name: this.$i18n.t('it_20764'), viewID: 3 },
                { id: 20727, name: this.$i18n.t('it_20727'), viewID: 5 },
                { id: 20737, name: this.$i18n.t('it_20737'), viewID: 6 },
                { id: 20746, name: this.$i18n.t('it_20746'), viewID: 8 },
                { id: 20761, name: this.$i18n.t('it_20761'), viewID: 9 },
                { id: 20762, name: this.$i18n.t('it_20762'), viewID: 10 },
                { id: 20501, name: this.$i18n.t('it_20501'), viewID: 11 },
                { id: 20502, name: this.$i18n.t('it_20502'), viewID: 12 },
                { id: 20504, name: this.$i18n.t('it_20504'), viewID: 14 },
                { id: 20507, name: this.$i18n.t('it_20507'), viewID: 16 },
                { id: 20509, name: this.$i18n.t('it_20509'), viewID: 17 },
                { id: 20510, name: this.$i18n.t('it_20510'), viewID: 19 },
                { id: 20587, name: this.$i18n.t('it_20587'), viewID: 20 },
                { id: 20511, name: this.$i18n.t('it_20511'), viewID: 21 },
                { id: 20513, name: this.$i18n.t('it_20513'), viewID: 22 },
                { id: 20514, name: this.$i18n.t('it_20514'), viewID: 23 },
                { id: 20516, name: this.$i18n.t('it_20516'), viewID: 24 },
                { id: 20517, name: this.$i18n.t('it_20517'), viewID: 25 },
                { id: 20518, name: this.$i18n.t('it_20518'), viewID: 27 },
                { id: 20527, name: this.$i18n.t('it_20527'), viewID: 35 },
                { id: 20528, name: this.$i18n.t('it_20528'), viewID: 36 },
                { id: 20530, name: this.$i18n.t('it_20530'), viewID: 37 },
                { id: 20573, name: this.$i18n.t('it_20573'), viewID: 39 },
                { id: 20541, name: this.$i18n.t('it_20541'), viewID: 42 },
                { id: 20543, name: this.$i18n.t('it_20543'), viewID: 44 },
                { id: 20545, name: this.$i18n.t('it_20545'), viewID: 45 },
                { id: 20546, name: this.$i18n.t('it_20546'), viewID: 46 },
                { id: 20570, name: this.$i18n.t('it_20570'), viewID: 47 },
                { id: 20571, name: this.$i18n.t('it_20571'), viewID: 48 },
                { id: 20572, name: this.$i18n.t('it_20572'), viewID: 50 },
                { id: 20574, name: this.$i18n.t('it_20574'), viewID: 51 },
                { id: 20575, name: this.$i18n.t('it_20575'), viewID: 52 },
                { id: 20576, name: this.$i18n.t('it_20576'), viewID: 53 },
                { id: 20577, name: this.$i18n.t('it_20577'), viewID: 54 },
                { id: 31737, name: this.$i18n.t('it_31737'), viewID: 55 },
                { id: 20578, name: this.$i18n.t('it_20578'), viewID: 56 },
                { id: 20579, name: this.$i18n.t('it_20579'), viewID: 57 },
                { id: 20987, name: this.$i18n.t('it_20987'), viewID: 58 },
                { id: 20582, name: this.$i18n.t('it_20582'), viewID: 60 },
                { id: 480069, name: this.$i18n.t('it_480069'), viewID: 61 },
                { id: 20584, name: this.$i18n.t('it_20584'), viewID: 62 },
                { id: 20585, name: this.$i18n.t('it_20585'), viewID: 63 },
                { id: 20586, name: this.$i18n.t('it_20586'), viewID: 64 },
                { id: 20588, name: this.$i18n.t('it_20588'), viewID: 65 },
                { id: 20589, name: this.$i18n.t('it_20589'), viewID: 66 },
                { id: 20590, name: this.$i18n.t('it_20590'), viewID: 67 },
                { id: 20591, name: this.$i18n.t('it_20591'), viewID: 68 },
                { id: 480052, name: this.$i18n.t('it_480052'), viewID: 69 },
                { id: 20592, name: this.$i18n.t('it_20592'), viewID: 70 },
                { id: 20593, name: this.$i18n.t('it_20593'), viewID: 71 },
                { id: 480056, name: this.$i18n.t('it_480056'), AviewID: 73 },
                { id: 480058, name: this.$i18n.t('it_480058'), viewID: 75 },
                { id: 20594, name: this.$i18n.t('it_20594'), viewID: 76 },
                { id: 20597, name: this.$i18n.t('it_20597'), viewID: 79 },
                { id: 20598, name: this.$i18n.t('it_20598'), viewID: 80 },
                { id: 20596, name: this.$i18n.t('it_20596'), viewID: 81 },
                { id: 480071, name: this.$i18n.t('it_480071'), viewID: 82 },
                { id: 20599, name: this.$i18n.t('it_20599'), viewID: 83 },
                { id: 20602, name: this.$i18n.t('it_20602'), viewID: 84 },
                { id: 20603, name: this.$i18n.t('it_20603'), viewID: 85 },
                { id: 20604, name: this.$i18n.t('it_20604'), viewID: 86 },
                { id: 20605, name: this.$i18n.t('it_20605'), viewID: 87 },
                { id: 480082, name: this.$i18n.t('it_480082'), viewID: 88 },
                { id: 20612, name: this.$i18n.t('it_20612'), viewID: 90 },
                { id: 20607, name: this.$i18n.t('it_20607'), viewID: 91 },
                { id: 20988, name: this.$i18n.t('it_20988'), viewID: 92 },
                { id: 20989, name: this.$i18n.t('it_20989'), PviewID: 93 },
                { id: 20992, name: this.$i18n.t('it_20992'), viewID: 95 },
                { id: 480093, name: this.$i18n.t('it_480093'), viewID: 97 },
                { id: 480095, name: this.$i18n.t('it_480095'), viewID: 98 },
                { id: 480096, name: this.$i18n.t('it_480096'), CviewID: 99 },
                { id: 20613, name: this.$i18n.t('it_20613'), viewID: 101 },
                { id: 20614, name: this.$i18n.t('it_20614'), viewID: 102 },
                { id: 480108, name: this.$i18n.t('it_480108'), viewID: 103 },
                { id: 480107, name: this.$i18n.t('it_480107'), viewID: 104 },
                { id: 480111, name: this.$i18n.t('it_480111'), BuviewID: 106 },
                { id: 480110, name: this.$i18n.t('it_480110'), viewID: 107 },
                { id: 480117, name: this.$i18n.t('it_480117'), viewID: 108 },
                { id: 480126, name: this.$i18n.t('it_480126'), viewID: 109 },
                { id: 480119, name: this.$i18n.t('it_480119'), viewID: 110 },
                { id: 480121, name: this.$i18n.t('it_480121'), viewID: 111 },
                { id: 480122, name: this.$i18n.t('it_480122'), AviewID: 112 },
                { id: 480123, name: this.$i18n.t('it_480123'), viewID: 113 },
                { id: 480118, name: this.$i18n.t('it_480118'), viewID: 114 },
                { id: 480127, name: this.$i18n.t('it_480127'), viewID: 115 },
                { id: 480129, name: this.$i18n.t('it_480129'), viewID: 116 },
                { id: 480130, name: this.$i18n.t('it_480130'), viewID: 117 },
                { id: 480137, name: this.$i18n.t('it_480137'), viewID: 118 },
                { id: 480152, name: this.$i18n.t('it_480152'), viewID: 121 },
                { id: 480158, name: this.$i18n.t('it_480158'), viewID: 123 },
                { id: 480169, name: this.$i18n.t('it_480169'), viewID: 125 },
                { id: 480168, name: this.$i18n.t('it_480168'), viewID: 126 },
                { id: 480176, name: this.$i18n.t('it_480176'), viewID: 127 },
                { id: 480187, name: this.$i18n.t('it_480187'), viewID: 130 },
                { id: 20618, name: this.$i18n.t('it_20618'), viewID: 133 },
                { id: 480204, name: this.$i18n.t('it_480204'), viewID: 135 },
                { id: 20506, name: this.$i18n.t('it_20506'), viewID: 0 },
                { id: 20515, name: this.$i18n.t('it_20515'), viewID: 0 },
                { id: 20519, name: this.$i18n.t('it_20519'), viewID: 0 },
                { id: 20522, name: this.$i18n.t('it_20522'), viewID: 0 },
                { id: 20524, name: this.$i18n.t('it_20524'), viewID: 0 },
                { id: 20535, name: this.$i18n.t('it_20535'), viewID: 0 },
                { id: 20537, name: this.$i18n.t('it_20537'), viewID: 0 },
                { id: 480205, name: this.$i18n.t('it_480205'), viewID: 0 },
                { id: 20538, name: this.$i18n.t('it_20538'), viewID: 0 },
                { id: 20547, name: this.$i18n.t('it_20547'), viewID: 0 },
                { id: 20548, name: this.$i18n.t('it_20548'), viewID: 0 },
                { id: 20556, name: this.$i18n.t('it_20556'), viewID: 0 },
                { id: 20567, name: this.$i18n.t('it_20567'), viewID: 0 },
                { id: 20990, name: this.$i18n.t('it_20990'), viewID: 0 },
                { id: 480097, name: this.$i18n.t('it_480097'), viewID: 0 },
                { id: 20549, name: this.$i18n.t('it_20549'), viewID: 0 },
                { id: 20564, name: this.$i18n.t('it_20564'), viewID: 0 },
                { id: 20559, name: this.$i18n.t('it_20559'), viewID: 0 },
                { id: 480131, name: this.$i18n.t('it_480131'), viewID: 0 },
                { id: 20565, name: this.$i18n.t('it_20565'), viewID: 0 },
                { id: 20568, name: this.$i18n.t('it_20568'), viewID: 0 },
                { id: 20560, name: this.$i18n.t('it_20560'), viewID: 0 },
                { id: 20561, name: this.$i18n.t('it_20561'), viewID: 0 },
                { id: 20562, name: this.$i18n.t('it_20562'), viewID: 0 },
                { id: 20566, name: this.$i18n.t('it_20566'), viewID: 0 },
                { id: 20569, name: this.$i18n.t('it_20569'), viewID: 0 },
                { id: 20550, name: this.$i18n.t('it_20550'), viewID: 0 },
                { id: 20551, name: this.$i18n.t('it_20551'), viewID: 0 },
                { id: 20555, name: this.$i18n.t('it_20555'), viewID: 0 },
                { id: 20558, name: this.$i18n.t('it_20558'), viewID: 0 },
                { id: 20553, name: this.$i18n.t('it_20553'), viewID: 0 },
                { id: 20554, name: this.$i18n.t('it_20554'), viewID: 0 },
                { id: 20557, name: this.$i18n.t('it_20557'), viewID: 0 },
                { id: 20601, name: this.$i18n.t('it_20601'), viewID: 0 },
                { id: 20583, name: this.$i18n.t('it_20583'), viewID: 0 },
                { id: 20608, name: this.$i18n.t('it_20608'), viewID: 0 },
                { id: 20609, name: this.$i18n.t('it_20609'), viewID: 0 },
                { id: 20610, name: this.$i18n.t('it_20610'), viewID: 0 },
                { id: 20611, name: this.$i18n.t('it_20611'), viewID: 0 },
                { id: 20552, name: this.$i18n.t('it_20552'), viewID: 0 },
                { id: 20563, name: this.$i18n.t('it_20563'), viewID: 0 },
            ],
            active: false,
        }
    },
    methods: {
        ...mapMutations(['SAVE_GARMENT', 'SAVE_GARMENT_ID', 'SAVE_GARMENT_NAME']),
        clickItem(event) {
            this.SAVE_GARMENT(parseInt(event.target.getAttribute('viewID')))
            this.SAVE_GARMENT_ID(parseInt(event.target.getAttribute('id')))
            this.SAVE_GARMENT_NAME(event.target.getAttribute('name'))
        },
    },
}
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
