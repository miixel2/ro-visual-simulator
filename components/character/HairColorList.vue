<template>
    <div class="container-hair-color">
        <ul class="ul-hair-color">
            <li v-for="(color, index) in colors" :key="index" class="li-hair-color">
                <img
                    :id="color.id"
                    v-lazy="{ src: require('@/assets/img/color/color' + color.id + '_off.png') }"
                    :alt="color.name"
                    class="img-hair-color"
                    @click="clickHairColor($event)"
                    @mouseover="overHairColor($event)"
                    @mouseleave="leaveHairColor($event)"
                />
            </li>
        </ul>
    </div>
</template>

<script lang="ts">
import { mapMutations } from 'vuex'

export default defineComponent({
    name: 'HairColorList',
    data() {
        return {
            active: Event.prototype,
            colors: [
                {
                    id: '01',
                    name: 'off',
                },
                {
                    id: '02',
                    name: 'yellow',
                },
                {
                    id: '03',
                    name: 'purple',
                },
                {
                    id: '04',
                    name: 'brown',
                },
                {
                    id: '05',
                    name: 'green',
                },
                {
                    id: '06',
                    name: 'blue',
                },
                {
                    id: '07',
                    name: 'white',
                },
                {
                    id: '08',
                    name: 'black',
                },
                {
                    id: '09',
                    name: 'red',
                },
            ],
        }
    },
    methods: {
        ...mapMutations(['SAVE_HAIR_COLOR']),
        clickHairColor(event: Event) {
            if (event) {
                const target = event.target as HTMLImageElement
                if (this.active) {
                    const activeTarget = this.active.target as HTMLImageElement
                    if (activeTarget) {
                        activeTarget.src = require('@/assets/img/color/color' + activeTarget.id + '_off.png')
                    }
                }
                this.active = event
                target.src = require('@/assets/img/color/color' + target.id + '_press.png')
                setTimeout(function () {
                    target.src = require('@/assets/img/color/color' + target.id + '_on.png')
                }, 200)
                this.SAVE_HAIR_COLOR(parseInt(target.id))
            }
        },
        overHairColor(event: Event) {
            if (event && this.active) {
                const target = event.target as HTMLImageElement
                const activeTarget = this.active.target as HTMLImageElement
                if (activeTarget.id !== target.id) {
                    target.src = require('@/assets/img/color/color' + target.id + '_off.png')
                }
            }
        },
        leaveHairColor(event: Event) {
            if (event && this.active) {
                const target = event.target as HTMLImageElement
                const activeTarget = this.active.target as HTMLImageElement
                if (activeTarget.id !== target.id) {
                    target.src = require('@/assets/img/color/color' + target.id + '_off.png')
                }
            }
        },
    },
})
</script>

<style scoped>
.ul-hair-color {
    list-style: none;
}

.li-hair-color {
    float: left;
    margin: 5px;
}
</style>
