import { defineStore } from 'pinia'

export interface Character {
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
