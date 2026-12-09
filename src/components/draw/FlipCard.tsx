import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { ConfettiBurst } from './ConfettiBurst'

/** Styles 3D nécessaires pour que chaque face ne soit visible que d'un côté. */
const faceStyle: CSSProperties = {
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
}

function Face({ back = false, className, children }: { back?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      style={{ ...faceStyle, transform: back ? 'rotateY(180deg)' : undefined }}
      className={cn('absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-card p-6', className)}
    >
      {children}
    </div>
  )
}

interface FlipCardProps {
  flipped: boolean
  onFlip: () => void
  receiverName: string
}

/**
 * Carte qui se retourne pour révéler le destinataire.
 * Anti-spoiler : le prénom n'est inséré dans le DOM qu'au moment du retournement.
 */
export function FlipCard({ flipped, onFlip, receiverName }: FlipCardProps) {
  return (
    <div className="relative aspect-3/4 w-full max-w-64 sm:max-w-72 md:max-w-80" style={{ perspective: 1200 }}>
      {flipped && <ConfettiBurst />}

      <motion.button
        type="button"
        onClick={onFlip}
        disabled={flipped}
        aria-label={flipped ? undefined : 'Retourner la carte'}
        className="relative size-full cursor-pointer rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 disabled:cursor-default"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateY: 0, scale: 0.8, opacity: 0 }}
        animate={{ rotateY: flipped ? 180 : 0, scale: 1, opacity: 1 }}
        whileHover={flipped ? undefined : { scale: 1.04, rotateZ: -1 }}
        whileTap={flipped ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 110, damping: 14 }}
      >
        {/* Face cachée : papier cadeau */}
        <Face className="bg-linear-135 from-santa-500 to-santa-600 shadow-2xl ring-4 ring-gold-400/70">
          {/* Ruban */}
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gold-400/80" />
          <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gold-400/80" />
          <motion.span
            aria-hidden="true"
            className="relative text-7xl"
            animate={{ rotate: [0, -10, 10, -6, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1.4 }}
          >
            🎁
          </motion.span>
          <span className="relative rounded-full bg-night-900/70 px-4 py-2 font-display font-semibold">
            Touche pour découvrir
          </span>
        </Face>

        {/* Face révélée */}
        <Face back className="bg-snow text-night-900 shadow-glow ring-4 ring-gold-400">
          {flipped && (
            <>
              <span aria-hidden="true" className="text-6xl">
                🎄
              </span>
              <span className="text-sm font-medium tracking-widest text-night-700 uppercase">Tu offres à</span>
              <span aria-live="polite" className="font-display text-4xl font-bold break-words text-santa-600 md:text-5xl">
                {receiverName}
              </span>
            </>
          )}
        </Face>
      </motion.button>
    </div>
  )
}
