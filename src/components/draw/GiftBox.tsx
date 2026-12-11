import { motion } from 'motion/react'
import gifts from '../../assets/draw/gifts.png'
import { cn } from '../../lib/cn'

interface GiftBoxProps {
  className?: string
}

/**
 * Paquet cadeau fermé, découpé dans la planche `gifts.png` (cadeau fermé à gauche, ouvert à droite).
 * Le cadrage reprend celui de la maquette Figma (taille et position du fond en %).
 * Il se trémousse de temps en temps pour donner envie de l'ouvrir.
 */
export function GiftBox({ className }: GiftBoxProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn('aspect-[336/337] bg-no-repeat', className)}
      style={{
        backgroundImage: `url(${gifts})`,
        backgroundSize: '293.88% 219.29%',
        backgroundPosition: '14.9% 54.5%',
        transformOrigin: '50% 90%',
      }}
      initial={{ y: 60, opacity: 0, scale: 0.85 }}
      animate={{ y: 0, opacity: 1, scale: 1, rotate: [0, 0, -4, 4, -3, 2, 0] }}
      transition={{
        y: { type: 'spring', stiffness: 160, damping: 16 },
        opacity: { duration: 0.3 },
        scale: { type: 'spring', stiffness: 160, damping: 16 },
        rotate: { duration: 1.2, repeat: Infinity, repeatDelay: 2.2, delay: 1 },
      }}
    />
  )
}
