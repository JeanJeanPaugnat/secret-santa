import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { RecapList } from '../components/draw/RecapList'
import { RevealDialog } from '../components/draw/RevealDialog'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { ConfirmModal } from '../components/ui/ConfirmModal'
import { Modal } from '../components/ui/Modal'
import { ScreenHeader } from '../components/ui/ScreenHeader'
import { cn } from '../lib/cn'
import type { Assignments, Participant } from '../types'

/** Modale actuellement ouverte sur cet écran. */
type Dialog = 'recap-warning' | 'recap' | 'redraw' | 'edit' | null

interface DrawScreenProps {
  participants: Participant[]
  assignments: Assignments
  revealedIds: string[]
  onRevealed: (id: string) => void
  onRedraw: () => void
  onEditParticipants: () => void
  onBack: () => void
}

/** Écran 3 : révélation du tirage, participant par participant (mode Pass & Play). */
export function DrawScreen({
  participants,
  assignments,
  revealedIds,
  onRevealed,
  onRedraw,
  onEditParticipants,
  onBack,
}: DrawScreenProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [dialog, setDialog] = useState<Dialog>(null)

  const revealedCount = revealedIds.length
  const total = participants.length
  const allRevealed = revealedCount === total

  const giver = participants.find((participant) => participant.id === activeId) ?? null
  const receiver = giver ? (participants.find((participant) => participant.id === assignments[giver.id]) ?? null) : null

  const closeDialog = () => setDialog(null)

  return (
    <section className="flex min-h-dvh flex-col pb-10">
      <ScreenHeader
        title="À qui le tour ?"
        subtitle="Passe l’appareil à chacun : touche ton prénom pour découvrir à qui tu offres un cadeau."
        onBack={onBack}
      />

      {/* Progression */}
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm text-frost">
          <span>Progression</span>
          <span>
            {revealedCount} / {total}
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-snow/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={revealedCount}
          aria-label="Participants ayant découvert leur tirage"
        >
          <motion.div
            className="h-full rounded-full bg-linear-to-r from-pine-500 to-gold-400"
            initial={false}
            animate={{ width: `${(revealedCount / total) * 100}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, height: 0 }}
            animate={{ opacity: 1, scale: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="overflow-hidden"
          >
            <div className="mb-6 rounded-card bg-pine-500/15 p-5 text-center ring-1 ring-pine-400/40">
              <motion.p
                aria-hidden="true"
                className="text-4xl"
                animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                🎉
              </motion.p>
              <p className="mt-2 font-display text-xl font-semibold">Tout le monde connaît son destinataire !</p>
              <p className="text-frost">Joyeuses fêtes et bons cadeaux 🎄</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grille des prénoms : 2 colonnes (mobile) → 3 (tablette) → 4 (PC) */}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {participants.map((participant, index) => {
          const done = revealedIds.includes(participant.id)
          return (
            <motion.li
              key={participant.id}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.06, type: 'spring', stiffness: 250, damping: 20 }}
            >
              <motion.button
                type="button"
                disabled={done}
                onClick={() => setActiveId(participant.id)}
                whileHover={done ? undefined : { y: -4 }}
                whileTap={done ? undefined : { scale: 0.95 }}
                aria-label={done ? `${participant.name} a déjà découvert son tirage` : `Découvrir le tirage de ${participant.name}`}
                className={cn(
                  'flex w-full flex-col items-center gap-2 rounded-card p-4 ring-1 transition-colors md:p-6',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400',
                  done
                    ? 'cursor-default bg-pine-500/10 ring-pine-400/30'
                    : 'cursor-pointer bg-snow/5 ring-snow/15 hover:bg-snow/10 hover:ring-gold-400/60',
                )}
              >
                <span className="relative">
                  <Avatar name={participant.name} size="lg" />
                  {done && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-pine-500 text-xs ring-2 ring-night-900"
                      aria-hidden="true"
                    >
                      ✓
                    </motion.span>
                  )}
                </span>
                <span className="w-full truncate font-display text-lg font-semibold">{participant.name}</span>
                <span className={cn('text-xs', done ? 'text-pine-400' : 'text-frost')}>
                  {done ? 'Déjà découvert' : 'Toucher pour voir'}
                </span>
              </motion.button>
            </motion.li>
          )
        })}
      </ul>

      {/* Actions organisateur */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <Button variant="secondary" onClick={() => setDialog('recap-warning')}>
          👀 Voir le récapitulatif complet
        </Button>
        <Button variant="ghost" onClick={() => setDialog('redraw')}>
          🎲 Refaire le tirage
        </Button>
        <Button variant="ghost" onClick={() => setDialog('edit')}>
          ✏️ Modifier les participants
        </Button>
      </div>

      <RevealDialog
        giver={giver}
        receiver={receiver}
        onCancel={() => setActiveId(null)}
        onDone={() => {
          if (giver) onRevealed(giver.id)
          setActiveId(null)
        }}
      />

      <ConfirmModal
        open={dialog === 'recap-warning'}
        title="Êtes-vous sûr ?"
        confirmLabel="Oui, tout afficher"
        tone="danger"
        onCancel={closeDialog}
        onConfirm={() => setDialog('recap')}
      >
        ⚠️ Attention aux spoilers ! Toutes les combinaisons vont s’afficher. À réserver à l’organisateur en cas
        d’oubli.
      </ConfirmModal>

      <Modal open={dialog === 'recap'} title="Récapitulatif du tirage" onClose={closeDialog}>
        <RecapList participants={participants} assignments={assignments} />
        <Button fullWidth className="mt-6" onClick={closeDialog} autoFocus>
          Masquer
        </Button>
      </Modal>

      <ConfirmModal
        open={dialog === 'redraw'}
        title="Refaire le tirage ?"
        confirmLabel="Nouveau tirage"
        tone="danger"
        onCancel={closeDialog}
        onConfirm={() => {
          closeDialog()
          onRedraw()
        }}
      >
        Le tirage actuel sera remplacé : ceux qui ont déjà découvert leur destinataire devront recommencer.
      </ConfirmModal>

      <ConfirmModal
        open={dialog === 'edit'}
        title="Modifier les participants ?"
        confirmLabel="Modifier la liste"
        tone="danger"
        onCancel={closeDialog}
        onConfirm={() => {
          closeDialog()
          onEditParticipants()
        }}
      >
        Le tirage actuel sera annulé. Il faudra relancer un tirage après vos modifications.
      </ConfirmModal>
    </section>
  )
}
