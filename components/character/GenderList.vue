<template>
    <div class="container-gender">
        <img
            v-lazy="{ src: male_btn_src }"
            alt="Male"
            @click="clickSexBtn(1)"
            @mouseover="overSexBtn(1)"
            @mouseleave="outSexBtn(1)"
        />
        <img
            v-lazy="{ src: female_btn_src }"
            alt="Female"
            @click="clickSexBtn(0)"
            @mouseover="overSexBtn(0)"
            @mouseleave="outSexBtn(0)"
        />
    </div>
</template>

<script lang="ts">
import { mapMutations } from 'vuex'

export default defineComponent({
    name: 'GenderList',
    data() {
        return {
            male_btn_src: require('@/assets/img/gender/bt_male_on.png'),
            male_btn_state: 1,
            female_btn_src: require('@/assets/img/gender/bt_female_off.png'),
            female_btn_state: 0,
        }
    },
    watch: {
        '$store.state.character.gender': {
            handler(newValue, _oldValue) {
                this.clickSexBtn(newValue)
            },
        },
    },
    methods: {
        ...mapMutations(['SAVE_GENDER']),
        clickSexBtn(id: number) {
            if (id) {
                if (!this.male_btn_state) {
                    this.male_btn_state = 1
                    this.male_btn_src = require('@/assets/img/gender/bt_male_press.png')
                    setTimeout(function (this: any) {
                        this.male_btn_src = require('@/assets/img/gender/bt_male_on.png')
                    }, 250)
                    this.female_btn_state = 0
                    this.female_btn_src = require('@/assets/img/gender/bt_female_off.png')
                }
            } else if (!this.female_btn_state) {
                this.female_btn_state = 1
                this.female_btn_src = require('@/assets/img/gender/bt_female_press.png')
                setTimeout(function (this: any) {
                    this.female_btn_src = require('@/assets/img/gender/bt_female_on.png')
                }, 250)
                this.male_btn_state = 0
                this.male_btn_src = require('@/assets/img/gender/bt_male_off.png')
            }
            this.SAVE_GENDER(id)
        },
        overSexBtn(id: number) {
            if (id) {
                if (!this.male_btn_state) {
                    this.male_btn_src = require('@/assets/img/gender/bt_male_over.png')
                }
            } else if (!this.female_btn_state) {
                this.female_btn_src = require('@/assets/img/gender/bt_female_over.png')
            }
        },
        outSexBtn(id: number) {
            if (id) {
                if (this.male_btn_state) {
                    this.male_btn_src = require('@/assets/img/gender/bt_male_on.png')
                } else {
                    this.male_btn_src = require('@/assets/img/gender/bt_male_off.png')
                }
            } else if (this.female_btn_state) {
                this.female_btn_src = require('@/assets/img/gender/bt_female_on.png')
            } else {
                this.female_btn_src = require('@/assets/img/gender/bt_female_off.png')
            }
        },
    },
})
</script>

<style scoped></style>
