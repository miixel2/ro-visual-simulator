import { renderCharacter } from '@/apis/zrenderer.api'

const getCharacter = async (body: string) => {
    return await renderCharacter(body)
}

export default defineNuxtPlugin(() => {
    const api = {
        zrenderer: { getCharacter },
    }
    return {
        provide: {
            api,
        },
    }
})
