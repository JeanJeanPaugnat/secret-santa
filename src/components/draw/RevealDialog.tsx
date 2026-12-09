import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Participant } from '../../types'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { FlipCard } from './FlipCard'

interface RevealDialogProps {
  giver: Participant | null
  receiver: Participant | null
  onCancel: () => void
  onDone: () => void
}

/** Plein écran de révélation, affiché au-dessus de la liste des prénoms. */
export function RevealDialog({ giver, receiver, onCancel, onDone }: RevealDialogProps) {
  return createPortal(
    <AnimatePresence>
      {giver && receiver && (
        // `key` : l'état interne repart de zéro pour chaque participant.
        <RevealFlow key={giver.id} giver={giver} receiver={receiver} onCancel={onCancel} onDone={onDone} />
      )}
    </AnimatePresence>,
    document.body,
  )
}

interface RevealFlowProps {
  giver: Participant
  receiver: Participant
  onCancel: () => void
  onDone: () => void
}

const step = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
}

/**
 * Parcours en 2 étapes :
 * 1. « Tu es bien X ? » — évite qu'on découvre le tirage de quelqu'un d'autre par erreur ;
 * 2. carte à retourner, puis validation pour cacher avant de passer l'appareil.
 */
function RevealFlow({ giver, receiver, onCancel, onDone }: RevealFlowProps) {
  const [confirmed, setConfirmed] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const titleId = useId()

  // Échap : annuler, uniquement tant que rien n'a été révélé.
  useEffect(() => {
    if (confirmed) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [confirmed, onCancel])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-night-950/95 px-6 py-[max(1.5rem,env(safe-area-inset-bottom))] text-center backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.div key="confirm" {...step} className="flex w-full max-w-sm flex-col items-center gap-5">
            <Avatar name={giver.name} size="xl" />
            <h2 id={titleId} className="font-display text-3xl font-bold md:text-4xl">
              Tu es bien {giver.name} ?
            </h2>
            <p className="text-frost">Vérifie que personne d’autre ne regarde l’écran 👀</p>
            <div className="mt-2 flex w-full flex-col gap-3">
              <Button size="lg" fullWidth onClick={() => setConfirmed(true)} autoFocus>
                Oui, c’est moi
              </Button>
              <Button variant="ghost" fullWidth onClick={onCancel}>
                Non, revenir à la liste
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="card" {...step} className="flex w-full max-w-sm flex-col items-center gap-6">
            <h2 id={titleId} className="font-display text-2xl font-bold md:text-3xl">
              {giver.name}, ton Secret Santa est…
            </h2>

            <FlipCard flipped={flipped} onFlip={() => setFlipped(true)} receiverName={receiver.name} />

            {/* Hauteur réservée pour éviter un saut de mise en page à l'apparition du bouton */}
            <div className="min-h-28 w-full">
              <AnimatePresence>
                {flipped && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col gap-2"
                  >
                    <Button size="lg" fullWidth variant="secondary" onClick={onDone} autoFocus>
                      🤫 C’est noté, je cache
                    </Button>
                    <p className="text-sm text-frost">Puis passe l’appareil à la personne suivante.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
