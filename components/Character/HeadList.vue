<template>
    <div class="container-head-list">
        <ul v-show="humanMale" id="human_male" class="ul-head-list">
            <li v-for="(head, index) in heads.human_male" :key="index">
                <img
                    :id="head"
                    v-lazy="{ src: getImgAssets('img_hairstyle' + head + '.png'), delay: 500 }"
                    class="li-head-normal"
                    :class="{ 'li-head-select': parseInt(head) === character.head }"
                    @click="clickHead($event)"
                />
            </li>
        </ul>
        <ul v-show="humanFemale" id="human_female" class="ul-head-list">
            <li v-for="(head, index) in heads.human_female" :key="index">
                <img
                    :id="head"
                    v-lazy="{ src: getImgAssets('img_hairstyle_girl' + head + '.png'), delay: 500 }"
                    class="li-head-normal"
                    :class="{ 'li-head-select': parseInt(head) === character.head }"
                    @click="clickHead($event)"
                />
            </li>
        </ul>
        <ul v-show="doramMale" id="doram_male" class="ul-head-list">
            <li v-for="(head, index) in heads.doram_male" :key="index">
                <img
                    :id="head"
                    v-lazy="{ src: getImgAssets('img_hairstyle_doramboy' + head + '.png'), delay: 500 }"
                    class="li-head-normal"
                    :class="{ 'li-head-select': parseInt(head) === character.head }"
                    @click="clickHead($event)"
                />
            </li>
        </ul>
        <ul v-show="doramFemale" id="doram_female" class="ul-head-list">
            <li v-for="(head, index) in heads.doram_female" :key="index">
                <img
                    :id="head"
                    :src="getImgAssets('img_hairstyle_doramgirl' + head + '.png')"
                    class="li-head-normal"
                    :class="{ 'li-head-select': parseInt(head) === character.head }"
                    @click="clickHead($event)"
                />
            </li>
        </ul>
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character'
import heads from '~/static/data/character/head.json'
import { getImgAssets } from '~/composables/useAssets'

const { character, SAVE_HEAD } = useCharacterStore()
const active = false
let humanMale = true
let humanFemale = false
let doramMale = false
let doramFemale = false

watch([character.gender, character.job], () => changeHeadList())

const clickHead = (event: any) => {
    SAVE_HEAD(parseInt(event.target.id))
}
const changeHeadList = () => {
    humanMale = humanFemale = doramMale = doramFemale = false
    if (parseInt(character.job[0]) === 4218 || parseInt(character.job[0]) === 4308) {
        doramMale = character.gender === 1
        doramFemale = character.gender !== 1
    } else {
        humanMale = character.gender === 1
        humanFemale = character.gender !== 1
    }
}
</script>

<style scoped>
.ul-head-list {
    list-style: none;
}

.li-head-normal,
.li-head-over,
.li-head-press,
.li-head-select {
    float: left;
    width: 36px;
    height: 37px;
    margin: 5px;
}

.li-head-normal {
    background: url('@/assets/img/head/bt_hairstyle_normal.png');
}

.li-head-over {
    background: url('@/assets/img/head/bt_hairstyle_over.png');
}

.li-head-press {
    background: url('@/assets/img/head/bt_hairstyle_press.png');
}

.li-head-select {
    background: url('@/assets/img/head/bt_hairstyle_select.png');
}
</style>
