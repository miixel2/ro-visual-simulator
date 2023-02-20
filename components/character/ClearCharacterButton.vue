<template>
    <div>
        <div>
            <button type="button" class="btn btn-outline-danger btn-sm m-2" @click="resetCharacter()">
                {{ $t('resetCharacter') }}
            </button>
        </div>
        <div>
            <button type="button" class="btn btn-outline-danger btn-sm m-2" @click="resetHeadgearTop()">
                {{ $t('top') }}
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm m-2" @click="resetHeadgearMid()">
                {{ $t('mid') }}
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm m-2" @click="resetHeadgearBot()">
                {{ $t('bot') }}
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm m-2" @click="resetGarment()">
                {{ $t('garment') }}
            </button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useCharacterStore } from '~/stores/character'
const {
    RESET_CHARACTER,
    SAVE_HEADGEAR_TOP,
    SAVE_HEADGEAR_TOP_ID,
    SAVE_HEADGEAR_TOP_NAME,
    SAVE_HEADGEAR_MID,
    SAVE_HEADGEAR_MID_ID,
    SAVE_HEADGEAR_MID_NAME,
    SAVE_HEADGEAR_BOTTOM,
    SAVE_HEADGEAR_BOTTOM_ID,
    SAVE_HEADGEAR_BOTTOM_NAME,
    SAVE_GARMENT,
    SAVE_GARMENT_ID,
    SAVE_GARMENT_NAME,
} = useCharacterStore()
const resetCharacter = () => {
    RESET_CHARACTER()
    resetHeadgearTop()
    resetHeadgearMid()
    resetHeadgearBot()
    resetGarment()
}
const resetHeadgearTop = () => {
    SAVE_HEADGEAR_TOP(0)
    SAVE_HEADGEAR_TOP_ID(19547)
    SAVE_HEADGEAR_TOP_NAME(null)
}
const resetHeadgearMid = () => {
    SAVE_HEADGEAR_MID(0)
    SAVE_HEADGEAR_MID_ID(19735)
    SAVE_HEADGEAR_MID_NAME(null)
}
const resetHeadgearBot = () => {
    SAVE_HEADGEAR_BOTTOM(0)
    SAVE_HEADGEAR_BOTTOM_ID(19783)
    SAVE_HEADGEAR_BOTTOM_NAME(null)
}
const resetGarment = () => {
    SAVE_GARMENT(0)
    SAVE_GARMENT_ID(20571)
    SAVE_GARMENT_NAME(null)
}
</script>
