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
                    'item-selected': parseInt(item.id) === $store.state.headgear_mid_id,
                    'item-disabled': parseInt(item.viewID) === 0,
                }"
                :viewID="item.viewID"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                :title="item.name"
                :name="item.name"
                @click="clickItem($event)"
            />
        </li>
    </ul>
</template>

<script>
import { mapMutations } from 'vuex'

export default {
    name: 'ItemListHeadMid',
    props: ['item_filter'],
    data() {
        return {
            items: [
                { id: 0, name: 'X', viewID: 0 },
                { id: 19830, name: this.$i18n.t('it_19830'), viewID: 12 },
                { id: 31487, name: this.$i18n.t('it_31487'), viewID: 13 },
                { id: 31155, name: this.$i18n.t('it_31155'), viewID: 27 },
                { id: 19638, name: this.$i18n.t('it_19638'), viewID: 65 },
                { id: 19551, name: this.$i18n.t('it_19551'), viewID: 73 },
                { id: 19734, name: this.$i18n.t('it_19734'), viewID: 83 },
                { id: 20142, name: this.$i18n.t('it_20142'), viewID: 92 },
                { id: 19735, name: this.$i18n.t('it_19735'), viewID: 100 },
                { id: 19550, name: this.$i18n.t('it_19550'), viewID: 125 },
                { id: 19679, name: this.$i18n.t('it_19679'), viewID: 185 },
                { id: 5329, name: this.$i18n.t('it_5329'), viewID: 187 },
                { id: 410011, name: this.$i18n.t('it_410011'), viewID: 187 },
                { id: 31570, name: this.$i18n.t('it_31570'), viewID: 207 },
                { id: 19554, name: this.$i18n.t('it_19554'), viewID: 230 },
                { id: 19680, name: this.$i18n.t('it_19680'), viewID: 253 },
                { id: 20166, name: this.$i18n.t('it_20166'), viewID: 336 },
                { id: 20145, name: this.$i18n.t('it_20145'), viewID: 345 },
                { id: 20146, name: this.$i18n.t('it_20146'), viewID: 394 },
                { id: 19801, name: this.$i18n.t('it_19801'), viewID: 403 },
                { id: 19722, name: this.$i18n.t('it_19722'), viewID: 404 },
                { id: 19769, name: this.$i18n.t('it_19769'), viewID: 405 },
                { id: 19810, name: this.$i18n.t('it_19810'), viewID: 422 },
                { id: 19877, name: this.$i18n.t('it_19877'), viewID: 467 },
                { id: 19669, name: this.$i18n.t('it_19669'), viewID: 468 },
                { id: 19919, name: this.$i18n.t('it_19919'), viewID: 472 },
                { id: 19924, name: this.$i18n.t('it_19924'), viewID: 480 },
                { id: 19826, name: this.$i18n.t('it_19826'), viewID: 584 },
                { id: 31184, name: this.$i18n.t('it_31184'), viewID: 609 },
                { id: 20391, name: this.$i18n.t('it_20391'), viewID: 632 },
                { id: 19954, name: this.$i18n.t('it_19954'), viewID: 661 },
                { id: 31262, name: this.$i18n.t('it_31262'), viewID: 661 },
                { id: 20144, name: this.$i18n.t('it_20144'), viewID: 665 },
                { id: 20126, name: this.$i18n.t('it_20126'), viewID: 667 },
                { id: 19534, name: this.$i18n.t('it_19534'), viewID: 693 },
                { id: 19509, name: this.$i18n.t('it_19509'), viewID: 695 },
                { id: 19510, name: this.$i18n.t('it_19510'), viewID: 696 },
                { id: 19511, name: this.$i18n.t('it_19511'), viewID: 697 },
                { id: 19512, name: this.$i18n.t('it_19512'), viewID: 698 },
                { id: 19542, name: this.$i18n.t('it_19542'), viewID: 712 },
                { id: 31327, name: this.$i18n.t('it_31327'), viewID: 737 },
                { id: 20215, name: this.$i18n.t('it_20215'), viewID: 760 },
                { id: 31505, name: this.$i18n.t('it_31505'), viewID: 782 },
                { id: 19925, name: this.$i18n.t('it_19925'), viewID: 807 },
                { id: 20108, name: this.$i18n.t('it_20108'), viewID: 813 },
                { id: 20314, name: this.$i18n.t('it_20314'), viewID: 856 },
                { id: 20311, name: this.$i18n.t('it_20311'), viewID: 873 },
                { id: 20136, name: this.$i18n.t('it_20136'), viewID: 875 },
                { id: 18742, name: this.$i18n.t('it_18742'), viewID: 881 },
                { id: 18744, name: this.$i18n.t('it_18744'), viewID: 883 },
                { id: 20221, name: this.$i18n.t('it_20221'), viewID: 886 },
                { id: 20077, name: this.$i18n.t('it_20077'), viewID: 925 },
                { id: 20230, name: this.$i18n.t('it_20230'), viewID: 936 },
                { id: 20295, name: this.$i18n.t('it_20295'), viewID: 954 },
                { id: 31118, name: this.$i18n.t('it_31118'), viewID: 984 },
                { id: 20312, name: this.$i18n.t('it_20312'), viewID: 989 },
                { id: 19752, name: this.$i18n.t('it_19752'), viewID: 990 },
                { id: 19776, name: this.$i18n.t('it_19776'), viewID: 998 },
                { id: 31561, name: this.$i18n.t('it_31561'), viewID: 1008 },
                { id: 31534, name: this.$i18n.t('it_31534'), viewID: 1019 },
                { id: 19787, name: this.$i18n.t('it_19787'), viewID: 1021 },
                { id: 31380, name: this.$i18n.t('it_31380'), viewID: 1035 },
                { id: 5912, name: this.$i18n.t('it_5912'), viewID: 1036 },
                { id: 20376, name: this.$i18n.t('it_20376'), viewID: 1072 },
                { id: 19871, name: this.$i18n.t('it_19871'), viewID: 1074 },
                { id: 19882, name: this.$i18n.t('it_19882'), viewID: 1086 },
                { id: 19912, name: this.$i18n.t('it_19912'), viewID: 1100 },
                { id: 410053, name: this.$i18n.t('it_410053'), viewID: 1169 },
                { id: 31527, name: this.$i18n.t('it_31527'), viewID: 1186 },
                { id: 20010, name: this.$i18n.t('it_20010'), viewID: 1198 },
                { id: 20047, name: this.$i18n.t('it_20047'), viewID: 1223 },
                { id: 31902, name: this.$i18n.t('it_31902'), viewID: 1237 },
                { id: 20101, name: this.$i18n.t('it_20101'), viewID: 1241 },
                { id: 31183, name: this.$i18n.t('it_31183'), viewID: 1250 },
                { id: 20116, name: this.$i18n.t('it_20116'), viewID: 1254 },
                { id: 20115, name: this.$i18n.t('it_20115'), viewID: 1255 },
                { id: 20131, name: this.$i18n.t('it_20131'), viewID: 1266 },
                { id: 20154, name: this.$i18n.t('it_20154'), viewID: 1275 },
                { id: 20399, name: this.$i18n.t('it_20399'), viewID: 1287 },
                { id: 20176, name: this.$i18n.t('it_20176'), viewID: 1288 },
                { id: 20195, name: this.$i18n.t('it_20195'), viewID: 1292 },
                { id: 20246, name: this.$i18n.t('it_20246'), viewID: 1309 },
                { id: 20255, name: this.$i18n.t('it_20255'), viewID: 1318 },
                { id: 20298, name: this.$i18n.t('it_20298'), viewID: 1340 },
                { id: 20299, name: this.$i18n.t('it_20299'), viewID: 1341 },
                { id: 20318, name: this.$i18n.t('it_20318'), viewID: 1354 },
                { id: 20319, name: this.$i18n.t('it_20319'), viewID: 1355 },
                { id: 20325, name: this.$i18n.t('it_20325'), viewID: 1363 },
                { id: 19289, name: this.$i18n.t('it_19289'), viewID: 1370 },
                { id: 20379, name: this.$i18n.t('it_20379'), viewID: 1404 },
                { id: 31609, name: this.$i18n.t('it_31609'), viewID: 1409 },
                { id: 20397, name: this.$i18n.t('it_20397'), viewID: 1415 },
                { id: 20406, name: this.$i18n.t('it_20406'), viewID: 1417 },
                { id: 20459, name: this.$i18n.t('it_20459'), viewID: 1423 },
                { id: 20430, name: this.$i18n.t('it_20430'), viewID: 1440 },
                { id: 31540, name: this.$i18n.t('it_31540'), viewID: 1456 },
                { id: 31483, name: this.$i18n.t('it_31483'), viewID: 1472 },
                { id: 31375, name: this.$i18n.t('it_31375'), viewID: 1490 },
                { id: 31047, name: this.$i18n.t('it_31047'), viewID: 1494 },
                { id: 31120, name: this.$i18n.t('it_31120'), viewID: 1548 },
                { id: 31122, name: this.$i18n.t('it_31122'), viewID: 1550 },
                { id: 31463, name: this.$i18n.t('it_31463'), viewID: 1561 },
                { id: 31168, name: this.$i18n.t('it_31168'), viewID: 1573 },
                { id: 31167, name: this.$i18n.t('it_31167'), viewID: 1575 },
                { id: 31186, name: this.$i18n.t('it_31186'), viewID: 1582 },
                { id: 31187, name: this.$i18n.t('it_31187'), viewID: 1583 },
                { id: 31203, name: this.$i18n.t('it_31203'), viewID: 1602 },
                { id: 31542, name: this.$i18n.t('it_31542'), viewID: 1634 },
                { id: 31250, name: this.$i18n.t('it_31250'), viewID: 1636 },
                { id: 31260, name: this.$i18n.t('it_31260'), viewID: 1639 },
                { id: 31299, name: this.$i18n.t('it_31299'), viewID: 1656 },
                { id: 31482, name: this.$i18n.t('it_31482'), viewID: 1656 },
                { id: 31301, name: this.$i18n.t('it_31301'), viewID: 1658 },
                { id: 31302, name: this.$i18n.t('it_31302'), viewID: 1659 },
                { id: 19291, name: this.$i18n.t('it_19291'), viewID: 1669 },
                { id: 31384, name: this.$i18n.t('it_31384'), viewID: 1684 },
                { id: 31398, name: this.$i18n.t('it_31398'), viewID: 1693 },
                { id: 31532, name: this.$i18n.t('it_31532'), viewID: 1696 },
                { id: 31403, name: this.$i18n.t('it_31403'), viewID: 1699 },
                { id: 31437, name: this.$i18n.t('it_31437'), viewID: 1705 },
                { id: 31480, name: this.$i18n.t('it_31480'), viewID: 1705 },
                { id: 31439, name: this.$i18n.t('it_31439'), viewID: 1707 },
                { id: 31449, name: this.$i18n.t('it_31449'), viewID: 1712 },
                { id: 31452, name: this.$i18n.t('it_31452'), viewID: 1715 },
                { id: 31538, name: this.$i18n.t('it_31538'), viewID: 1717 },
                { id: 31455, name: this.$i18n.t('it_31455'), viewID: 1718 },
                { id: 31472, name: this.$i18n.t('it_31472'), viewID: 1723 },
                { id: 31488, name: this.$i18n.t('it_31488'), viewID: 1738 },
                { id: 31491, name: this.$i18n.t('it_31491'), viewID: 1741 },
                { id: 31512, name: this.$i18n.t('it_31512'), viewID: 1754 },
                { id: 31568, name: this.$i18n.t('it_31568'), viewID: 1760 },
                { id: 31567, name: this.$i18n.t('it_31567'), viewID: 1783 },
                { id: 31574, name: this.$i18n.t('it_31574'), viewID: 1790 },
                { id: 31600, name: this.$i18n.t('it_31600'), viewID: 1804 },
                { id: 31601, name: this.$i18n.t('it_31601'), viewID: 1805 },
                { id: 31814, name: this.$i18n.t('it_31814'), viewID: 1809 },
                { id: 31614, name: this.$i18n.t('it_31614'), viewID: 1812 },
                { id: 31617, name: this.$i18n.t('it_31617'), viewID: 1815 },
                { id: 31618, name: this.$i18n.t('it_31618'), viewID: 1816 },
                { id: 31620, name: this.$i18n.t('it_31620'), viewID: 1818 },
                { id: 31911, name: this.$i18n.t('it_31911'), viewID: 1830 },
                { id: 31673, name: this.$i18n.t('it_31673'), viewID: 1867 },
                { id: 21202, name: this.$i18n.t('it_21202'), viewID: 1869 },
                { id: 31686, name: this.$i18n.t('it_31686'), viewID: 1875 },
                { id: 31687, name: this.$i18n.t('it_31687'), viewID: 1876 },
                { id: 31688, name: this.$i18n.t('it_31688'), viewID: 1877 },
                { id: 31699, name: this.$i18n.t('it_31699'), viewID: 1880 },
                { id: 31813, name: this.$i18n.t('it_31813'), viewID: 1881 },
                { id: 31715, name: this.$i18n.t('it_31715'), viewID: 1887 },
                { id: 31716, name: this.$i18n.t('it_31716'), viewID: 1888 },
                { id: 31947, name: this.$i18n.t('it_31947'), viewID: 1898 },
                { id: 31787, name: this.$i18n.t('it_31787'), viewID: 1915 },
                { id: 31798, name: this.$i18n.t('it_31798'), viewID: 1922 },
                { id: 31823, name: this.$i18n.t('it_31823'), viewID: 1933 },
                { id: 31851, name: this.$i18n.t('it_31851'), viewID: 1949 },
                { id: 31923, name: this.$i18n.t('it_31923'), viewID: 1994 },
                { id: 31924, name: this.$i18n.t('it_31924'), viewID: 1995 },
                { id: 410005, name: this.$i18n.t('it_410005'), viewID: 1996 },
                { id: 31930, name: this.$i18n.t('it_31930'), viewID: 2000 },
                { id: 31931, name: this.$i18n.t('it_31931'), viewID: 2001 },
                { id: 31934, name: this.$i18n.t('it_31934'), viewID: 2004 },
                { id: 420016, name: this.$i18n.t('it_420016'), viewID: 2025 },
                { id: 410030, name: this.$i18n.t('it_410030'), viewID: 2039 },
                { id: 410031, name: this.$i18n.t('it_410031'), viewID: 2040 },
                { id: 410032, name: this.$i18n.t('it_410032'), viewID: 2041 },
                { id: 410033, name: this.$i18n.t('it_410033'), viewID: 2042 },
                { id: 410034, name: this.$i18n.t('it_410034'), viewID: 2043 },
                { id: 410035, name: this.$i18n.t('it_410035'), viewID: 2044 },
                { id: 410036, name: this.$i18n.t('it_410036'), viewID: 2045 },
                { id: 410037, name: this.$i18n.t('it_410037'), viewID: 2046 },
                { id: 410038, name: this.$i18n.t('it_410038'), viewID: 2047 },
                { id: 410039, name: this.$i18n.t('it_410039'), viewID: 2048 },
                { id: 410040, name: this.$i18n.t('it_410040'), viewID: 2049 },
                { id: 410041, name: this.$i18n.t('it_410041'), viewID: 2050 },
                { id: 410042, name: this.$i18n.t('it_410042'), viewID: 2051 },
                { id: 410043, name: this.$i18n.t('it_410043'), viewID: 2052 },
                { id: 410044, name: this.$i18n.t('it_410044'), viewID: 2053 },
                { id: 410045, name: this.$i18n.t('it_410045'), viewID: 2054 },
                { id: 410029, name: this.$i18n.t('it_410029'), viewID: 2055 },
                { id: 410048, name: this.$i18n.t('it_410048'), viewID: 2058 },
                { id: 410049, name: this.$i18n.t('it_410049'), viewID: 2060 },
                { id: 21207, name: this.$i18n.t('it_21207'), viewID: 2078 },
                { id: 410055, name: this.$i18n.t('it_410055'), viewID: 2082 },
                { id: 410054, name: this.$i18n.t('it_410054'), viewID: 2083 },
                { id: 410056, name: this.$i18n.t('it_410056'), viewID: 2086 },
                { id: 410060, name: this.$i18n.t('it_410060'), viewID: 2093 },
                { id: 410061, name: this.$i18n.t('it_410061'), viewID: 2095 },
                { id: 410068, name: this.$i18n.t('it_410068'), viewID: 2126 },
                { id: 410072, name: this.$i18n.t('it_410072'), viewID: 2127 },
                { id: 410081, name: this.$i18n.t('it_410081'), viewID: 2136 },
                { id: 410082, name: this.$i18n.t('it_410082'), viewID: 2137 },
                { id: 410095, name: this.$i18n.t('it_410095'), viewID: 2151 },
                { id: 410099, name: this.$i18n.t('it_410099'), viewID: 2156 },
                { id: 410108, name: this.$i18n.t('it_410108'), viewID: 2169 },
                { id: 410103, name: this.$i18n.t('it_410103'), viewID: 2171 },
                { id: 410111, name: this.$i18n.t('it_410111'), viewID: 2182 },
                { id: 410112, name: this.$i18n.t('it_410112'), viewID: 2183 },
                { id: 410113, name: this.$i18n.t('it_410113'), viewID: 2184 },
                { id: 410114, name: this.$i18n.t('it_410114'), viewID: 2185 },
                { id: 410115, name: this.$i18n.t('it_410115'), viewID: 2186 },
                { id: 410116, name: this.$i18n.t('it_410116'), viewID: 2187 },
                { id: 410117, name: this.$i18n.t('it_410117'), viewID: 2188 },
                { id: 410118, name: this.$i18n.t('it_410118'), viewID: 2189 },
                { id: 410121, name: this.$i18n.t('it_410121'), viewID: 2199 },
                { id: 410133, name: this.$i18n.t('it_410133'), viewID: 2246 },
                { id: 19603, name: this.$i18n.t('it_19603'), viewID: 0 },
                { id: 19918, name: this.$i18n.t('it_19918'), viewID: 0 },
                { id: 20209, name: this.$i18n.t('it_20209'), viewID: 0 },
                { id: 20404, name: this.$i18n.t('it_20404'), viewID: 0 },
                { id: 20439, name: this.$i18n.t('it_20439'), viewID: 0 },
                { id: 31089, name: this.$i18n.t('it_31089'), viewID: 0 },
                { id: 31313, name: this.$i18n.t('it_31313'), viewID: 0 },
                { id: 31391, name: this.$i18n.t('it_31391'), viewID: 0 },
                { id: 31942, name: this.$i18n.t('it_31942'), viewID: 0 },
                { id: 410051, name: this.$i18n.t('it_410051'), viewID: 0 },
                { id: 31515, name: this.$i18n.t('it_31515'), viewID: 0 },
                { id: 410127, name: this.$i18n.t('it_410127'), viewID: 0 },
            ],
            active: false,
        }
    },
    methods: {
        ...mapMutations(['SAVE_HEADGEAR_MID', 'SAVE_HEADGEAR_MID_ID', 'SAVE_HEADGEAR_MID_NAME']),
        clickItem(event) {
            this.SAVE_HEADGEAR_MID(parseInt(event.target.getAttribute('viewID')))
            this.SAVE_HEADGEAR_MID_ID(parseInt(event.target.getAttribute('id')))
            this.SAVE_HEADGEAR_MID_NAME(event.target.getAttribute('name'))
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
