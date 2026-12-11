import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Participant } from '../../types'
import { ChunkyButton } from '../ui/ChunkyButton'
import { FlipCard } from './FlipCard'

interface RevealDialogProps {
  giver: Participant | null
  receiver: Participant | null
  onDone: () => void
}

/** Plein écran de révélation, ouvert par le bouton « Ouvrir » de l'écran du tirage. */
export function RevealDialog({ giver, receiver, onDone }: RevealDialogProps) {
  return createPortal(
    <AnimatePresence>
      {giver && receiver && (
        // `key` : l'état interne repart de zéro pour chaque joueur.
        <RevealFlow key={giver.id} giver={giver} receiver={receiver} onDone={onDone} />
      )}
    </AnimatePresence>,
    document.body,
  )
}

interface RevealFlowProps {
  giver: Participant
  receiver: Participant
  onDone: () => void
}

/**
 * La carte apparaît puis se retourne toute seule (le joueur a déjà confirmé en appuyant sur « Ouvrir »).
 * Pas de fermeture par Échap : une fois révélé, on valide pour cacher avant de passer l'appareil.
 */
function RevealFlow({ giver, receiver, onDone }: RevealFlowProps) {
  const [flipped, setFlipped] = useState(false)
  const titleId = useId()

  useEffect(() => {
    const timer = window.setTimeout(() => setFlipped(true), 600)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-dusk-900/95 px-6 py-[max(1.5rem,env(safe-area-inset-bottom))] text-center backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="flex w-full max-w-sm flex-col items-center gap-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h2 id={titleId} className="font-gummy text-3xl font-extrabold text-white md:text-4xl">
          {giver.name}, ton Secret Santa est…
        </h2>

        <FlipCard flipped={flipped} onFlip={() => setFlipped(true)} receiverName={receiver.name} />

        {/* Hauteur réservée pour éviter un saut de mise en page à l'apparition du bouton */}
        <div className="min-h-32 w-full">
          <AnimatePresence>
            {flipped && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col gap-1"
              >
                <ChunkyButton tone="leaf" size="form" onClick={onDone} autoFocus className="mx-[3px]">
                  C’est noté, je cache
                </ChunkyButton>
                <p className="font-gummy text-frost">Puis passe l’appareil à la personne suivante.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
