import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const avatarGradients = [
  'from-[#6deee0] via-[#640168] to-[#130c12]',
  'from-[#ffaaf7] via-[#640168] to-[#21191f]',
  'from-[#d4c1ce] via-[#3b3239] to-[#130c12]',
  'from-[#6deee0] via-[#3b3239] to-[#130c12]',
  'from-[#d4c1ce] via-[#640168] to-[#130c12]',
  'from-[#ffaaf7] via-[#3b3239] to-[#130c12]',
  'from-[#6deee0] via-[#21191f] to-[#640168]',
  'from-[#ffaaf7] via-[#21191f] to-[#640168]',
]

export function getAvatarGradient(seed: string) {
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  }
  return avatarGradients[hash % avatarGradients.length]
}
