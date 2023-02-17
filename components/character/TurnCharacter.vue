<template>
    <div>
        <div>
            <img v-lazy="{ src: turn_left_src }" class="mx-1 min_turn" @click="turnHeadLeft($event)" />
            <img v-lazy="{ src: turn_right_src }" class="mx-1 min_turn" @click="turnHeadRight($event)" />
        </div>
        <div>
            <img v-lazy="{ src: turn_left_src }" class="mx-1" @click="turnLeft($event)" />
            <img v-lazy="{ src: turn_right_src }" class="mx-1" @click="turnRight($event)" />
        </div>
    </div>
</template>

<script lang="ts">
import { mapMutations } from 'vuex'

export default defineComponent({
    name: 'TurnCharacter',
    data() {
        return {
            turn_left_src: require('../../assets/img/interface/bt_leftturn_normal.png'),
            turn_right_src: require('../../assets/img/interface/bt_rightturn_normal.png'),
        }
    },
    methods: {
        ...mapMutations(['SAVE_CHARACTER_POSITION', 'SAVE_CHARACTER_HEAD']),
        turnLeft(_event: any) {
            this.turn_left_src = require('../../assets/img/interface/bt_leftturn_press.png')
            setTimeout(() => {
                this.turn_left_src = require('../../assets/img/interface/bt_leftturn_normal.png')
            }, 250)
            this.SAVE_CHARACTER_POSITION('left')
        },
        turnRight(_event: any) {
            this.turn_right_src = require('../../assets/img/interface/bt_rightturn_press.png')
            setTimeout(() => {
                this.turn_right_src = require('../../assets/img/interface/bt_rightturn_normal.png')
            }, 250)
            this.SAVE_CHARACTER_POSITION('right')
        },
        turnHeadLeft(_event: any) {
            this.SAVE_CHARACTER_HEAD('left')
        },
        turnHeadRight(_event: any) {
            this.SAVE_CHARACTER_HEAD('right')
        },
    },
})
</script>

<style scoped>
.min_turn {
    width: 15px;
}
</style>
