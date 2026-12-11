import type { CSSProperties } from 'react'
import creamSheet from '../../assets/draw/gifts.png'
import redSheet from '../../assets/draw/gifts-red.png'
import { cn } from '../../lib/cn'

/**
 * Découpes des planches de cadeaux (cadeau fermé à gauche, ouvert à droite),
 * reprises des cadrages de la maquette Figma : ratio du cadre, taille et position du fond.
 */
const CROPS = {
  'cream-closed': { sheet: creamSheet, aspect: '336 / 337', size: '293.88% 219.29%', position: '14.9% 54.5%' },
  'red-closed': { sheet: redSheet, aspect: '379 / 378', size: '290.19% 218.44%', position: '14.8% 53.7%' },
  'red-open': { sheet: redSheet, aspect: '595 / 498', size: '196.26% 175.91%', position: '88.6% 54.7%' },
} as const

export type GiftCrop = keyof typeof CROPS

interface GiftSpriteProps {
  crop: GiftCrop
  className?: string
  style?: CSSProperties
}

/** Image d'un cadeau découpée dans sa planche (décorative). */
export function GiftSprite({ crop, className, style }: GiftSpriteProps) {
  const { sheet, aspect, size, position } = CROPS[crop]
  return (
    <span
      aria-hidden="true"
      className={cn('block bg-no-repeat', className)}
      style={{ aspectRatio: aspect, backgroundImage: `url(${sheet})`, backgroundSize: size, backgroundPosition: position, ...style }}
    />
  )
}
