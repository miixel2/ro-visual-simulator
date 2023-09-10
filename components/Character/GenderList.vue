<template>
    <div class="container-gender">
        <img
            v-lazy="{ src: maleBtnImgSrc, delay: 500 }"
            alt="Male"
            @click="clickSexBtn(1)"
            @mouseover="overSexBtn(1)"
            @mouseleave="outSexBtn(1)"
        />
        <img
            v-lazy="{ src: femaleBtnImgSrc, delay: 500 }"
            alt="Female"
            @click="clickSexBtn(0)"
            @mouseover="overSexBtn(0)"
            @mouseleave="outSexBtn(0)"
        />
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '~/stores/character'
import { getImages } from '~/composables/useAssets'
const {
    bt_male_on,
    bt_male_off,
    bt_male_over,
    bt_male_press,
    bt_female_press,
    bt_female_on,
    bt_female_over,
    bt_female_off,
} = getImages()

const character = useCharacterStore()
const btMaleOn = bt_male_on
const btMaleOff = bt_male_off
const btMaleOver = bt_male_over
const btMalePress = bt_male_press
const btFemalePress = bt_female_press
const btFemaleOn = bt_female_on
const btFemaleOver = bt_female_over
const btFemaleOff = bt_female_off

let maleBtnImgSrc = btMaleOn
let maleBtnState = 1
let femaleBtnImgSrc = btFemaleOff
let femaleBtnState = 0

const clickSexBtn = (id: number) => {
    if (id) {
        if (!maleBtnState) {
            maleBtnState = 1
            maleBtnImgSrc = btMalePress
            setTimeout(function (this: any) {
                maleBtnImgSrc = btMaleOn
            }, 250)
            femaleBtnState = 0
            femaleBtnImgSrc = btFemaleOff
        }
    } else if (!femaleBtnState) {
        femaleBtnState = 1
        femaleBtnImgSrc = btFemalePress
        setTimeout(function (this: any) {
            femaleBtnImgSrc = btFemaleOn
        }, 250)
        maleBtnState = 0
        maleBtnImgSrc = btMaleOff
    }
    character.SAVE_GENDER(id)
}

const overSexBtn = (id: number) => {
    if (id) {
        if (!maleBtnState) {
            maleBtnImgSrc = btMaleOver
        }
    } else if (!femaleBtnState) {
        femaleBtnImgSrc = btFemaleOver
    }
}

const outSexBtn = (id: number) => {
    if (id) {
        if (maleBtnState) {
            maleBtnImgSrc = btMaleOn
        } else {
            maleBtnImgSrc = btMaleOff
        }
    } else if (femaleBtnState) {
        femaleBtnImgSrc = btFemaleOn
    } else {
        femaleBtnImgSrc = btFemaleOff
    }
}
</script>

<style scoped></style>
