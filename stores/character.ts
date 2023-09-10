import { defineStore } from 'pinia'
interface Character {
    gender: number
    job: string[]
    jobName: string
    head: number
    headPalette: number
    headdir: number
    headgear: number[]
    garment: number
    bodyPalette: number
    action: number
    canvas: string
    outfit: number
    headgearTopId: number
    headgearTopName: string | null
    headgearMidId: number
    headgearMidName: string | null
    headgearBottomId: number
    headgearBottomName: string | null
    garmentId: number
    garmentName: string | null
    cashMountChecked: number
    regularMountChecked: number
}

interface State {
    character: Character
}

export const useCharacterStore = defineStore('character', {
    state: (): State => ({
        character: {
            gender: 1,
            job: ['0'],
            jobName: 'Novice',
            head: 1,
            headPalette: 1,
            headdir: 0,
            headgear: [0, 0, 0],
            garment: 0,
            bodyPalette: 0,
            action: 0,
            canvas: '200x200+100+150',
            outfit: 0,
            headgearTopId: 0,
            headgearTopName: null,
            headgearMidId: 0,
            headgearMidName: null,
            headgearBottomId: 0,
            headgearBottomName: null,
            garmentId: 0,
            garmentName: null,
            cashMountChecked: 0,
            regularMountChecked: 0,
        },
    }),

    getters: {
        getCharacter(): Character {
            return this.character
        },
    },
    actions: {
        SAVE_GENDER(gender: number) {
            this.character.gender = gender
        },
        SAVE_HAIR_COLOR(id: number) {
            this.character.headPalette = id - 1
        },
        SAVE_HEAD(id: number) {
            this.character.head = id
        },
        SAVE_BODY_PALETTE(id: number) {
            this.character.bodyPalette = id
        },
        SAVE_JOB(id: string) {
            this.character.job[0] = id
        },
        SAVE_JOB_NAME(name: string) {
            this.character.jobName = name
        },
        SAVE_HEADGEAR_TOP(viewId: number) {
            this.character.headgear[1] = viewId
        },
        SAVE_HEADGEAR_TOP_ID(itemId: number) {
            this.character.headgearTopId = itemId
        },
        SAVE_HEADGEAR_TOP_NAME(name: string | null) {
            this.character.headgearTopName = name
        },
        SAVE_HEADGEAR_MID(viewId: number) {
            this.character.headgear[2] = viewId
        },
        SAVE_HEADGEAR_MID_ID(itemId: number) {
            this.character.headgearMidId = itemId
        },
        SAVE_HEADGEAR_MID_NAME(name: string | null) {
            this.character.headgearMidName = name
        },
        SAVE_HEADGEAR_BOTTOM(viewId: number) {
            this.character.headgear[0] = viewId
        },
        SAVE_HEADGEAR_BOTTOM_ID(itemId: number) {
            this.character.headgearBottomId = itemId
        },
        SAVE_HEADGEAR_BOTTOM_NAME(name: string | null) {
            this.character.headgearBottomName = name
        },
        SAVE_GARMENT(viewId: number) {
            this.character.garment = viewId
        },
        SAVE_GARMENT_ID(itemId: number) {
            this.character.garmentId = itemId
        },
        SAVE_GARMENT_NAME(name: string | null) {
            this.character.garmentName = name
        },
        SAVE_CHARACTER_POSITION(side: string) {
            if (side === 'left') {
                const action = (this.character.action + 1) % 8
                if (action === 0) {
                    this.character.action -= 7
                } else {
                    this.character.action++
                }
            } else {
                const action = this.character.action % 8
                if (action === 0) {
                    this.character.action += 7
                } else {
                    this.character.action--
                }
            }
        },
        SAVE_CHARACTER_HEAD(side: string) {
            const positions = [1, 0, 2]
            const currentHeadPosition = this.character.headdir
            let index = positions.findIndex((index) => index === currentHeadPosition)
            if (side === 'right') {
                if (index > 0) index--
                this.character.headdir = positions[index]
            } else {
                if (index < 2) index++
                this.character.headdir = positions[index]
            }
        },
        SAVE_ACTION(id: number) {
            const action = (this.character.action + 1) % 8
            this.character.action = id + action - 1
            if (this.character.action < 0) this.character.action = 0
        },
        SAVE_OUTFIT(checked: boolean) {
            if (checked) {
                this.character.outfit = 1
            } else {
                this.character.outfit = 0
            }
        },
        SAVE_CASH_MOUNT(checked: boolean) {
            if (checked) {
                this.character.cashMountChecked = 1
            } else {
                this.character.cashMountChecked = 0
            }
        },
        SAVE_REGULAR_MOUNT(checked: boolean) {
            if (checked) {
                this.character.regularMountChecked = 1
            } else {
                this.character.regularMountChecked = 0
            }
        },
        RESET_CHARACTER() {
            this.$reset()
        },
        SAVE_CHARACTER(character: Character) {
            this.character = character
        },
    },
})
