import { filename } from 'pathe/utils'
export default function useAssets(path: string) {
    let assets
    if (/(\.svg)$/i.exec(path)) assets = import.meta.glob('~/assets/img/**/*.svg', { eager: true })
    else if (/(\.png)$/i.exec(path)) assets = import.meta.glob('~/assets/img/**/*.png', { eager: true })
    else assets = import.meta.glob('~/assets/img/**/*.jpg', { eager: true })
    const fileName = filename(path)
    const images = Object.fromEntries(
        Object.entries(assets).map(([key, value]) => [filename(key), (value as Record<string, any>).default]),
    )
    return images[fileName]
}

export const getImgAssets = (path: string) => {
    return useAssets(`${path}`)
}

export const getImages = () => {
    const assets = import.meta.glob('~/assets/img/**/*.(svg|png|jpg|jpeg)', { eager: true })
    return Object.fromEntries(
        Object.entries(assets).map(([key, value]) => [filename(key), (value as Record<string, any>).default]),
    )
}
