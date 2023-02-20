<template>
    <div class="container-character">
        <div class="container">
            <div class="row">
                <div class="col-md-12 bg-gradient-ragnarok bg-gradient-ragnarok-border my-5">
                    <div class="col-md-12 card ragnarok-card">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="row g-0">
                                    <div class="col-md-12 content">
                                        <i class="fa fa-user-circle" aria-hidden="true"></i>
                                        {{ $t('visualSimulator') }}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row g-0">
                            <div class="col-md-6 p-3">
                                <div class="col-md-12">
                                    <div class="card card-job-shadow">
                                        <div class="card p-1">
                                            <div class="card-job-inner p-2">
                                                <JobList />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-12">
                                    <div class="card card-job-shadow">
                                        <div class="card p-1">
                                            <div class="card-job-inner">
                                                <div class="row">
                                                    <div class="col-md-12">
                                                        <form class="form">
                                                            <div class="input-group py-2 px-1">
                                                                <div class="input-group-text">
                                                                    <i class="fas fa-search"></i>
                                                                </div>
                                                                <input
                                                                    v-model="searchItemQuery"
                                                                    type="text"
                                                                    class="form-control"
                                                                    :placeholder="$t('searchItem')"
                                                                />
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                                <div class="d-flex align-items-start">
                                                    <div
                                                        id="v-pills-tab"
                                                        class="nav flex-column nav-pills"
                                                        role="tablist"
                                                        aria-orientation="vertical"
                                                    >
                                                        <button
                                                            id="v-pills-top-tab"
                                                            class="nav-link btn-tab-item active"
                                                            data-bs-toggle="pill"
                                                            data-bs-target="#v-pills-top"
                                                            type="button"
                                                            role="tab"
                                                            aria-controls="v-pills-top"
                                                            aria-selected="true"
                                                        >
                                                            <img :src="itemTopSrc" alt="Item Top Tab" />
                                                            <br />
                                                            <label v-if="character.headgearTopName !== null">
                                                                {{ character.headgearTopName }}
                                                            </label>
                                                            <label v-else>{{ $t('top') }}</label>
                                                        </button>
                                                        <button
                                                            id="v-pills-mid-tab"
                                                            class="nav-link btn-tab-item"
                                                            data-bs-toggle="pill"
                                                            data-bs-target="#v-pills-mid"
                                                            type="button"
                                                            role="tab"
                                                            aria-controls="v-pills-mid"
                                                            aria-selected="false"
                                                        >
                                                            <img :src="itemMidSrc" alt="Item Mid Tab" />
                                                            <br />
                                                            <label v-if="character.headgearMidName !== null">
                                                                {{ character.headgearMidName }}
                                                            </label>
                                                            <label v-else>{{ $t('mid') }}</label>
                                                        </button>
                                                        <button
                                                            id="v-pills-bot-tab"
                                                            class="nav-link btn-tab-item"
                                                            data-bs-toggle="pill"
                                                            data-bs-target="#v-pills-bot"
                                                            type="button"
                                                            role="tab"
                                                            aria-controls="v-pills-bot"
                                                            aria-selected="false"
                                                        >
                                                            <img :src="itemBotSrc" alt="Item Bot Tab" />
                                                            <br />
                                                            <label v-if="character.headgearBottomName !== null">
                                                                {{ character.headgearBottomName }}
                                                            </label>
                                                            <label v-else>{{ $t('bot') }}</label>
                                                        </button>
                                                        <button
                                                            id="v-pills-garment-tab"
                                                            class="nav-link btn-tab-item"
                                                            data-bs-toggle="pill"
                                                            data-bs-target="#v-pills-garment"
                                                            type="button"
                                                            role="tab"
                                                            aria-controls="v-pills-garment"
                                                            aria-selected="false"
                                                        >
                                                            <img :src="itemGarmentSrc" alt="Item Garment Tab" />
                                                            <br />
                                                            <label v-if="character.garmentName !== null">
                                                                {{ character.garmentName }}
                                                            </label>
                                                            <label v-else>{{ $t('garment') }}</label>
                                                        </button>
                                                    </div>
                                                    <div id="v-pills-tabContent" class="tab-content">
                                                        <div
                                                            id="v-pills-top"
                                                            class="tab-pane tab-pane-items fade show active"
                                                            role="tabpanel"
                                                            aria-labelledby="v-pills-top-tab"
                                                        >
                                                            <ItemListHeadTop :itemFilter="searchItemQuery" />
                                                        </div>
                                                        <div
                                                            id="v-pills-mid"
                                                            class="tab-pane tab-pane-items fade"
                                                            role="tabpanel"
                                                            aria-labelledby="v-pills-mid-tab"
                                                        >
                                                            <ItemListHeadMid :itemFilter="searchItemQuery" />
                                                        </div>
                                                        <div
                                                            id="v-pills-bot"
                                                            class="tab-pane tab-pane-items fade"
                                                            role="tabpanel"
                                                            aria-labelledby="v-pills-bot-tab"
                                                        >
                                                            <ItemListHeadBottom :itemFilter="searchItemQuery" />
                                                        </div>
                                                        <div
                                                            id="v-pills-garment"
                                                            class="tab-pane tab-pane-items fade"
                                                            role="tabpanel"
                                                            aria-labelledby="v-pills-garment-tab"
                                                        >
                                                            <ItemListGarment :itemFilter="searchItemQuery" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6 py-2">
                                <div class="bg-gradient-ragnarok bg-gradient-ragnarok-border">
                                    <div class="row g-0">
                                        <div class="col-md-6">
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div class="d-flex justify-content-center">
                                                        <GenderList />
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div
                                                        class="character-box d-flex flex-column justify-content-center align-items-center"
                                                    >
                                                        <img
                                                            id="download-icon"
                                                            :src="getImgAssets('download.svg')"
                                                            data-bs-toggle="tooltip"
                                                            data-bs-placement="top"
                                                            :data-bs-original-title="
                                                                'Download your ' + selectedJob + ' character'
                                                            "
                                                            alt="Download your icon"
                                                            @click="downloadImage(selectedJob)"
                                                        />
                                                        <JobCharacter />
                                                    </div>
                                                    <div class="mb-3 d-flex flex-column align-items-center">
                                                        <TurnCharacter />
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div class="d-flex justify-content-center">
                                                        <BodyPalette />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <h6>{{ $t('hairStyle') }}</h6>
                                                    <HeadList />
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <h6>{{ $t('hairColor') }}</h6>
                                                    <div class="card px-2 py-1">
                                                        <HairColorList />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="row py-2 px-2">
                                    <h6>{{ $t('actions') }}</h6>
                                    <ActionList />
                                </div>
                                <div class="row py-2 px-2">
                                    <div class="col-md-6">
                                        <h6>{{ $t('costume') }}</h6>
                                        <OutfitCheckbox />
                                    </div>
                                    <div class="col-md-6">
                                        <h6>{{ $t('reset') }}</h6>
                                        <ClearCharacterButton />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { Tooltip } from 'bootstrap'
import dayjs from 'dayjs'
import GenderList from '@/components/character/GenderList.vue'
import HairColorList from '@/components/character/HairColorList.vue'
import HeadList from '@/components/character/HeadList.vue'
import BodyPalette from '@/components/character/BodyPalette.vue'
import JobList from '@/components/character/JobList.vue'
import ItemListHeadTop from '@/components/character/ItemListHeadTop.vue'
import ItemListHeadMid from '@/components/character/ItemListHeadMid.vue'
import ItemListGarment from '@/components/character/ItemListGarment.vue'
import ItemListHeadBottom from '@/components/character/ItemListHeadBottom.vue'
import JobCharacter from '@/components/character/Character.vue'
import TurnCharacter from '@/components/character/TurnCharacter.vue'
import ActionList from '@/components/character/ActionList.vue'
import ClearCharacterButton from '@/components/character/ClearCharacterButton.vue'
import OutfitCheckbox from '@/components/character/OutfitCheckbox.vue'
import { useCharacterStore } from '@/stores/character'
import { getImgAssets } from '~/composables/useAssets'
const config = useRuntimeConfig()

const { character, SAVE_CHARACTER, RESET_CHARACTER } = useCharacterStore()

const dpImgUrl = config.public.itemUrl
let itemTopSrc = `${dpImgUrl}/19547.png`
let itemMidSrc = `${dpImgUrl}/19735.png`
let itemBotSrc = `${dpImgUrl}/19783.png`
let itemGarmentSrc = `${dpImgUrl}/20571.png`
let selectedJob = 'Novice'
const searchItemQuery = ''

watch([character.headgearTopId], (val) => updateItemSrc('headgear_top_id', val[0]))
watch([character.headgearMidId], (val) => updateItemSrc('headgear_mid_id', val[0]))
watch([character.headgearBottomId], (val) => updateItemSrc('headgear_bottom_id', val[0]))
watch([character.garmentId], (val) => updateItemSrc('garment_id', val[0]))
watch([character.jobName], (val) => updateItemSrc('character.jobName', val[0]))

const updateItemSrc = (item: string, val: number | string) => {
    if (item === 'headgear_top_id') {
        itemTopSrc = `${dpImgUrl}/${val}.png`
    } else if (item === 'headgear_mid_id') {
        itemMidSrc = `${dpImgUrl}/${val}.png`
    } else if (item === 'headgear_bottom_id') {
        itemBotSrc = `${dpImgUrl}/${val}.png`
    } else if (item === 'garment_id') {
        itemGarmentSrc = `${dpImgUrl}/${val}.png`
    } else if (item === 'character.jobName') {
        selectedJob = `${dpImgUrl}/${val}.png`
    }
}

onMounted(() => {
    document.title = 'Ragnarok Online Visual Simulator'
    loadLocalStorage()
    activeTooltip()

    document.addEventListener('keydown', (event) => {
        const keyName = event.key
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(keyName)) {
            event.preventDefault()
            const tabPaneItemsWidth =
                document.querySelector('div.tab-pane-items[id^=v-pills-].show.active')?.clientWidth || 0
            const numberOfItems = document.querySelectorAll(
                'div.tab-pane-items[id^=v-pills-].show.active li.li-item',
            ).length
            const itemsPerRow = (tabPaneItemsWidth - 32) / 32
            const listOfAllItems = document.querySelector(
                'div.tab-pane-items[id^=v-pills-].show.active ul.ul-item-list',
            )
            const selectedItem = document.querySelector(
                'div.tab-pane-items[id^=v-pills-].show.active ul.ul-item-list img.item-selected',
            )?.parentElement
            const selectedItemIndex = Array.prototype.indexOf.call(listOfAllItems?.children, selectedItem)
            const itemList = document.querySelectorAll(
                'div.tab-pane-items[id^=v-pills-].show.active ul.ul-item-list li.li-item',
            )

            switch (keyName) {
                case 'ArrowUp':
                    if (selectedItemIndex >= itemsPerRow)
                        (itemList[selectedItemIndex - itemsPerRow].children[0] as HTMLElement).click()
                    break
                case 'ArrowDown':
                    if (selectedItemIndex < numberOfItems - itemsPerRow)
                        (itemList[selectedItemIndex + itemsPerRow].children[0] as HTMLElement).click()
                    break
                case 'ArrowLeft':
                    if (selectedItemIndex >= 1) (itemList[selectedItemIndex - 1].children[0] as HTMLElement).click()
                    break
                case 'ArrowRight':
                    if (selectedItemIndex < numberOfItems - 1)
                        (itemList[selectedItemIndex + 1].children[0] as HTMLElement).click()
                    break
                default:
            }
        }
    })
})

const activeTooltip = () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new Tooltip(tooltipTriggerEl)
    })
}
const loadLocalStorage = () => {
    const character = localStorage.getItem('character')
    if (character != null) {
        SAVE_CHARACTER(JSON.parse(character))
    } else {
        RESET_CHARACTER()
    }
}
const downloadImage = (jobName: string) => {
    const charImage = document.getElementById('charImage') as HTMLImageElement
    const imageLink = document.createElement('a')
    const date = dayjs().format('YYYY-MM-DD-HHmmss')
    imageLink.download = `Your-${jobName}-style-${date}.png`
    imageLink.href = charImage?.src
    imageLink.click()
}
</script>
<style scoped>
.item-list {
    padding: 10px;
}

.bg-gradient-ragnarok {
    background-image: linear-gradient(
        135deg,
        rgba(231, 231, 255, 1) 0%,
        rgba(255, 231, 231, 1) 35%,
        rgba(225, 255, 254, 1) 100%
    );
    padding: 5px;
}

.bg-gradient-ragnarok-border {
    border: solid 1px #dddddd;
    border-radius: 5px;
}

.ragnarok-card {
    padding: 10px;
}

.card-job-shadow {
    -webkit-box-shadow: 0 0 2px 5px #cddefb;
    box-shadow: 0 0 2px 5px #cddefb;
}

.card-job-inner {
    border: 1px dashed #4bb1f5;
    border-radius: 6px;
}

.tab-pane-items {
    max-height: 250px;
    overflow-y: scroll;
}

.character-box {
    width: 100%;
    height: 200px;
    display: flex;
    flex-wrap: wrap;
    position: relative;
}

.container-character {
    min-height: 90vh;
}

.btn-tab-item {
    min-width: 125px;
}

.character-box #download-icon {
    width: 1.3rem;
    height: 1.3rem;
    cursor: pointer;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;
}
</style>
