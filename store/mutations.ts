import { MutationTree } from 'vuex'
import { State, Character } from '@/store/state'

export enum MutationType {
    SAVE_GENDER = 'SAVE_GENDER',
    SAVE_HAIR_COLOR = 'SAVE_HAIR_COLOR',
    SAVE_HEAD = 'SAVE_HEAD',
    SAVE_BODY_PALETTE = 'SAVE_BODY_PALETTE',
    SAVE_JOB = 'SAVE_JOB',
    SAVE_JOB_NAME = 'SAVE_JOB_NAME',
    SAVE_HEADGEAR_TOP = 'SAVE_HEADGEAR_TOP',
    SAVE_HEADGEAR_TOP_ID = 'SAVE_HEADGEAR_TOP_ID',
    SAVE_HEADGEAR_TOP_NAME = 'SAVE_HEADGEAR_TOP_NAME',
    SAVE_HEADGEAR_MID = 'SAVE_HEADGEAR_MID',
    SAVE_HEADGEAR_MID_ID = 'SAVE_HEADGEAR_MID_ID',
    SAVE_HEADGEAR_MID_NAME = 'SAVE_HEADGEAR_MID_NAME',
    SAVE_HEADGEAR_BOTTOM = 'SAVE_HEADGEAR_BOTTOM',
    SAVE_HEADGEAR_BOTTOM_ID = 'SAVE_HEADGEAR_BOTTOM_ID',
    SAVE_HEADGEAR_BOTTOM_NAME = 'SAVE_HEADGEAR_BOTTOM_NAME',
    SAVE_GARMENT = 'SAVE_GARMENT',
    SAVE_GARMENT_ID = 'SAVE_GARMENT_ID',
    SAVE_GARMENT_NAME = 'SAVE_GARMENT_NAME',
    SAVE_CHARACTER_POSITION = 'SAVE_CHARACTER_POSITION',
    SAVE_CHARACTER_HEAD = 'SAVE_CHARACTER_HEAD',
    SAVE_ACTION = 'SAVE_ACTION',
    SAVE_OUTFIT = 'SAVE_OUTFIT',
    RESET_CHARACTER = 'RESET_CHARACTER',
    SAVE_CHARACTER = 'SAVE_CHARACTER',
}

export type Mutations = {
    [MutationType.SAVE_GENDER](state: State, gender: number): void
    [MutationType.SAVE_HAIR_COLOR](state: State, id: number): void
    [MutationType.SAVE_HEAD](state: State, id: number): void
    [MutationType.SAVE_BODY_PALETTE](state: State, id: number): void
    [MutationType.SAVE_JOB](state: State, id: number): void
    [MutationType.SAVE_JOB_NAME](state: State, name: string): void
    [MutationType.SAVE_HEADGEAR_TOP](state: State, viewId: number): void
    [MutationType.SAVE_HEADGEAR_TOP_ID](state: State, itemId: number): void
    [MutationType.SAVE_HEADGEAR_TOP_NAME](state: State, name: string): void
    [MutationType.SAVE_HEADGEAR_MID](state: State, viewId: number): void
    [MutationType.SAVE_HEADGEAR_MID_ID](state: State, itemId: number): void
    [MutationType.SAVE_HEADGEAR_MID_NAME](state: State, name: string): void
    [MutationType.SAVE_HEADGEAR_BOTTOM](state: State, viewId: number): void
    [MutationType.SAVE_HEADGEAR_BOTTOM_ID](state: State, itemId: number): void
    [MutationType.SAVE_HEADGEAR_BOTTOM_NAME](state: State, name: string): void
    [MutationType.SAVE_GARMENT](state: State, viewId: number): void
    [MutationType.SAVE_GARMENT_ID](state: State, itemId: number): void
    [MutationType.SAVE_GARMENT_NAME](state: State, name: string): void
    [MutationType.SAVE_CHARACTER_POSITION](state: State, side: string): void
    [MutationType.SAVE_CHARACTER_HEAD](state: State, side: string): void
    [MutationType.SAVE_ACTION](state: State, id: number): void
    [MutationType.SAVE_OUTFIT](state: State, checked: number): void
    [MutationType.RESET_CHARACTER](state: State): void
    [MutationType.SAVE_CHARACTER](state: State, character: Character): void
}

export const mutations: MutationTree<State> & Mutations = {
    SAVE_GENDER(state, gender) {
        state.character.gender = gender
    },
    SAVE_HAIR_COLOR(state, id) {
        state.character.headPalette = id - 1
    },
    SAVE_HEAD(state, id) {
        state.character.head = id
    },
    SAVE_BODY_PALETTE(state, id) {
        state.character.bodyPalette = id
    },
    SAVE_JOB(state, id) {
        state.character.job[0] = id.toString()
    },
    SAVE_JOB_NAME(state, name) {
        state.character.jobName = name
    },
    SAVE_HEADGEAR_TOP(state, viewId) {
        state.character.headgear[1] = viewId
    },
    SAVE_HEADGEAR_TOP_ID(state, itemId) {
        state.headgear_top_id = itemId
    },
    SAVE_HEADGEAR_TOP_NAME(state, name) {
        state.headgear_top_name = name
    },
    SAVE_HEADGEAR_MID(state, viewId) {
        state.character.headgear[2] = viewId
    },
    SAVE_HEADGEAR_MID_ID(state, itemId) {
        state.headgear_mid_id = itemId
    },
    SAVE_HEADGEAR_MID_NAME(state, name) {
        state.headgear_mid_name = name
    },
    SAVE_HEADGEAR_BOTTOM(state, viewId) {
        state.character.headgear[0] = viewId
    },
    SAVE_HEADGEAR_BOTTOM_ID(state, itemId) {
        state.headgear_bottom_id = itemId
    },
    SAVE_HEADGEAR_BOTTOM_NAME(state, name) {
        state.headgear_bottom_name = name
    },
    SAVE_GARMENT(state, viewId) {
        state.character.garment = viewId
    },
    SAVE_GARMENT_ID(state, itemId) {
        state.garment_id = itemId
    },
    SAVE_GARMENT_NAME(state, name) {
        state.garment_name = name
    },
    SAVE_CHARACTER_POSITION(state, side) {
        if (side === 'left') {
            const action = (state.character.action + 1) % 8
            if (action === 0) {
                state.character.action -= 7
            } else {
                state.character.action++
            }
        } else {
            const action = state.character.action % 8
            if (action === 0) {
                state.character.action += 7
            } else {
                state.character.action--
            }
        }
    },
    SAVE_CHARACTER_HEAD(state, side) {
        const positions = [1, 0, 2]
        const currentHeadPosition = state.character.headdir
        let index = positions.findIndex((index) => index === currentHeadPosition)
        if (side === 'right') {
            if (index > 0) index--
            state.character.headdir = positions[index]
        } else {
            if (index < 2) index++
            state.character.headdir = positions[index]
        }
    },
    SAVE_ACTION(state, id) {
        const action = (state.character.action + 1) % 8
        state.character.action = id + action - 1
        if (state.character.action < 0) state.character.action = 0
    },
    SAVE_OUTFIT(state, checked) {
        if (checked) {
            state.character.outfit = 1
        } else {
            state.character.outfit = 0
        }
    },
    RESET_CHARACTER(state) {
        state.character.gender = 1
        state.character.job = ['0']
        state.character.jobName = 'Novice'
        state.character.head = 1
        state.character.headPalette = 1
        state.character.headgear = [0, 0, 0]
        state.character.garment = 0
        state.character.bodyPalette = 0
        state.character.action = 0
        state.character.outfit = 0
        state.character.headdir = 0
    },
    SAVE_CHARACTER(state, character) {
        state.character = character
    },
}
