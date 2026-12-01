// Tayyor rasmlar: internetsiz ishlashi uchun SVG ko'rinishida yasaladi.
const ART = {
  cat: ['🐱', '#ffd6a5', '#ff8fab'],
  dog: ['🐶', '#caf0f8', '#48cae4'],
  fox: ['🦊', '#ffe8d6', '#f4a261'],
  panda: ['🐼', '#d8f3dc', '#52b788'],
  butterfly: ['🦋', '#e0c3fc', '#8ec5fc'],
  flower: ['🌻', '#fff3b0', '#90dbf4'],
  mountain: ['🏔️', '#a2d2ff', '#cdb4db'],
  sea: ['🐬', '#90e0ef', '#0077b6'],
  rocket: ['🚀', '#3a0ca3', '#4cc9f0'],
  planet: ['🪐', '#10002b', '#7b2cbf'],
  robot: ['🤖', '#bde0fe', '#6d6875'],
  paint: ['🎨', '#fbc4ab', '#b5838d'],
  cake: ['🧁', '#ffc8dd', '#ffafcc'],
  pizza: ['🍕', '#ffd166', '#ef476f'],
  fruit: ['🍓', '#fefae0', '#e76f51'],
  ball: ['⚽', '#b7e4c7', '#2d6a4f'],
  bike: ['🚲', '#ffddd2', '#83c5be'],
  books: ['📚', '#e9edc9', '#d4a373'],
  music: ['🎸', '#f1c0e8', '#7209b7'],
  rainbow: ['🌈', '#caffbf', '#9bf6ff'],
} as const

export type ArtKey = keyof typeof ART
export const ART_KEYS = Object.keys(ART) as ArtKey[]
export const art = (key: ArtKey) => `art:${key}`

const cache = new Map<string, string>()

export function imageUrl(img: string) {
  if (!img.startsWith('art:')) return img
  let url = cache.get(img)
  if (!url) {
    const [emoji, from, to] = ART[img.slice(4) as ArtKey] ?? ART.rainbow
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="800" height="800" fill="url(#g)"/><g fill="#fff" opacity=".28"><circle cx="130" cy="150" r="70"/><circle cx="680" cy="230" r="38"/><circle cx="640" cy="660" r="110"/><circle cx="170" cy="620" r="28"/></g><text x="400" y="420" font-size="340" text-anchor="middle" dominant-baseline="central">${emoji}</text></svg>`
    url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    cache.set(img, url)
  }
  return url
}

/** Yuklangan rasmni kichraytiradi, shunda keshda kam joy oladi. */
export function readImage(file: File, max = 1080) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      const k = Math.min(1, max / Math.max(image.width, image.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(image.width * k)
      canvas.height = Math.round(image.height * k)
      const g = canvas.getContext('2d')!
      g.fillStyle = '#fff'
      g.fillRect(0, 0, canvas.width, canvas.height)
      g.drawImage(image, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.82))
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('bad image'))
    }
    image.src = url
  })
}

export const FILTERS = [
  { name: 'Normal', css: 'none' },
  { name: 'Clarendon', css: 'contrast(1.2) saturate(1.35)' },
  { name: 'Gingham', css: 'brightness(1.05) hue-rotate(-10deg) sepia(0.15)' },
  { name: 'Moon', css: 'grayscale(1) contrast(1.1) brightness(1.1)' },
  { name: 'Lark', css: 'contrast(0.9) brightness(1.12) saturate(1.2)' },
  { name: 'Juno', css: 'saturate(1.7) contrast(1.05) hue-rotate(-5deg)' },
  { name: 'Reyes', css: 'sepia(0.35) brightness(1.1) contrast(0.85)' },
]
