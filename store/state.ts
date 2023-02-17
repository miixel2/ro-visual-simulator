export type Character = {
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
}

export type State = {
    character: Character
    headgear_top_id: number
    headgear_top_name: string | null
    headgear_mid_id: number
    headgear_mid_name: string | null
    headgear_bottom_id: number
    headgear_bottom_name: string | null
    garment_id: number
    garment_name: string | null
}

export const state: State = {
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
    },
    headgear_top_id: 0,
    headgear_top_name: null,
    headgear_mid_id: 0,
    headgear_mid_name: null,
    headgear_bottom_id: 0,
    headgear_bottom_name: null,
    garment_id: 0,
    garment_name: null,
}
