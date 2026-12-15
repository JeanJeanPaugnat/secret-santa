import { motion } from 'motion/react'
import { GiftSprite } from './GiftSprite'

interface GiftBoxProps {
  className?: string
}

/** Paquet cadeau fermé de l'écran du tour : il se trémousse de temps en temps pour donner envie de l'ouvrir. */
export function GiftBox({ className }: GiftBoxProps) {
  return (
    <motion.div
      className={className}
      style={{ transformOrigin: '50% 90%' }}
      initial={{ y: 60, opacity: 0, scale: 0.85 }}
      animate={{ y: 0, opacity: 1, scale: 1, rotate: [0, 0, -4, 4, -3, 2, 0] }}
      transition={{
        y: { type: 'spring', stiffness: 160, damping: 16 },
        opacity: { duration: 0.3 },
        scale: { type: 'spring', stiffness: 160, damping: 16 },
        rotate: { duration: 1.2, repeat: Infinity, repeatDelay: 2.2, delay: 1 },
      }}
    >
      <GiftSprite crop="cream-closed" />
    </motion.div>
  )
}
