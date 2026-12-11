import { motion } from 'motion/react'
import { cn } from '../../lib/cn'

const COLORS = ['bg-gold-400', 'bg-gold-300', 'bg-cherry-500', 'bg-white']

/**
 * Particules calculées une seule fois au chargement du module (rendu pur) :
 * elles jaillissent vers le haut en éventail, puis retombent (trajectoire en cloche).
 */
const PIECES = Array.from({ length: 34 }, (_, id) => {
  const spread = (Math.random() - 0.5) * 2 // -1 (gauche) → 1 (droite)
  const height = 180 + Math.random() * 260
  return {
    id,
    star: id % 4 === 0,
    color: COLORS[id % COLORS.length],
    width: 6 + Math.random() * 6,
    x: spread * (120 + Math.random() * 120),
    peak: -height,
    fall: -height * 0.35 + Math.random() * 120,
    rotate: (Math.random() - 0.5) * 900,
    delay: Math.random() * 0.12,
    duration: 1.3 + Math.random() * 0.6,
  }
})

/** Explosion de rubans et d'étoiles qui sortent du cadeau à son ouverture. */
export function GiftBurst({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute size-0', className)}>
      {PIECES.map((piece) => (
        <motion.span
          key={piece.id}
          className={cn(
            'absolute -translate-1/2',
            piece.star ? 'text-xl leading-none text-gold-300' : cn('rounded-[2px]', piece.color),
          )}
          style={piece.star ? undefined : { width: piece.width, height: piece.width * 1.8 }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
          animate={{
            x: [0, piece.x * 0.7, piece.x],
            y: [0, piece.peak, piece.fall],
            opacity: [1, 1, 0],
            scale: [0.4, 1.1, 0.9],
            rotate: [0, piece.rotate * 0.5, piece.rotate],
          }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: ['easeOut', 'easeIn'], times: [0, 0.4, 1] }}
        >
          {piece.star ? '✦' : null}
        </motion.span>
      ))}
    </div>
  )
}
