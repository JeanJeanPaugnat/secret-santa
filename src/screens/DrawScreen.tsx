import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import arrowLeft from '../assets/participants/icon-arrow-left.svg'
import { GiftBox } from '../components/draw/GiftBox'
import { RecapList } from '../components/draw/RecapList'
import { RevealDialog } from '../components/draw/RevealDialog'
import { AnimalAvatar } from '../components/ui/AnimalAvatar'
import { ChunkyButton } from '../components/ui/ChunkyButton'
import { ConfirmModal } from '../components/ui/ConfirmModal'
import { Modal } from '../components/ui/Modal'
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

/**
 * Écran 3 : tirage en mode Pass & Play (maquette Figma « iPhone 17 - 8 »).
 * Les joueurs passent chacun leur tour, dans l'ordre de la liste : l'écran affiche le prochain
 * joueur qui n'a pas encore découvert son destinataire, il appuie sur « Ouvrir ».
 * Une fois tout le monde passé, l'écran de fin donne accès aux actions de l'organisateur.
 */
export function DrawScreen({
  participants,
  assignments,
  revealedIds,
  onRevealed,
  onRedraw,
  onEditParticipants,
  onBack,
}: DrawScreenProps) {
  const [opening, setOpening] = useState(false)
  const [dialog, setDialog] = useState<Dialog>(null)

  const current = participants.find((participant) => !revealedIds.includes(participant.id)) ?? null
  const receiver = current ? (participants.find((participant) => participant.id === assignments[current.id]) ?? null) : null

  const closeDialog = () => setDialog(null)

  return (
    <section className="flex min-h-dvh flex-col bg-dusk-900">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-[29px] md:max-w-2xl md:px-10 lg:max-w-5xl">
        <header className="pt-[31px] md:pt-12">
          <ChunkyButton tone="lagoon" size="md" onClick={onBack} aria-label="Retour à l’accueil" className="w-[49px] px-0">
            <img src={arrowLeft} alt="" width={25} height={25} />
          </ChunkyButton>
        </header>

        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              // Nouvelle clé à chaque joueur : l'écran se rejoue quand on passe l'appareil.
              key={current.id}
              className="flex flex-1 flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-12"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            >
              {/* Joueur dont c'est le tour */}
              {/* Mobile / tablette : posé juste au-dessus du cadeau, comme sur la maquette. PC : centré. */}
              <div className="flex flex-1 flex-col items-center justify-end gap-1 pt-6 pb-[18px] lg:flex-none lg:justify-center lg:py-6">
                <p className="sr-only">C’est au tour de</p>
                <motion.div
                  className="w-[min(246px,30dvh)] md:w-[min(300px,30dvh)] lg:w-[min(320px,45dvh)]"
                  initial={{ scale: 0.6, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                >
                  <AnimalAvatar participant={current} />
                </motion.div>
                <h1 className="max-w-full truncate text-center font-gummy text-[40px] text-white md:text-5xl">
                  {current.name}
                </h1>
              </div>

              {/* Cadeau + bouton « Ouvrir » posé dessus */}
              <div className="relative -mx-[29px] flex justify-center pb-3 md:mx-0 lg:pb-0">
                <GiftBox className="w-[min(336px,40dvh)] md:w-[min(400px,40dvh)] lg:w-[min(420px,60dvh)]" />
                <div className="absolute inset-x-0 bottom-[33px] px-[41px] md:mx-auto md:max-w-sm md:px-0 lg:bottom-[5%]">
                  <ChunkyButton tone="cherry" onClick={() => setOpening(true)} className="w-full">
                    Ouvrir
                  </ChunkyButton>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              className="flex flex-1 flex-col items-center justify-center gap-8 py-10 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <div className="font-gummy">
                <h1 className="text-[40px] leading-tight font-extrabold text-white md:text-5xl">Tout le monde a ouvert son cadeau !</h1>
                <p className="mt-3 text-xl text-frost">Joyeuses fêtes et bons cadeaux.</p>
              </div>
              <div className="flex w-full max-w-sm flex-col gap-2 px-[3px]">
                <ChunkyButton tone="leaf" size="form" onClick={() => setDialog('recap-warning')}>
                  Voir le récapitulatif
                </ChunkyButton>
                <ChunkyButton tone="lagoon" size="form" onClick={() => setDialog('redraw')}>
                  Refaire le tirage
                </ChunkyButton>
                <ChunkyButton tone="berry" size="form" onClick={() => setDialog('edit')}>
                  Modifier les joueurs
                </ChunkyButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <RevealDialog
        giver={opening ? current : null}
        receiver={opening ? receiver : null}
        onDone={() => {
          if (current) onRevealed(current.id)
          setOpening(false)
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
        <ChunkyButton tone="leaf" size="form" onClick={closeDialog} autoFocus className="mx-[3px] mt-[30px] w-[calc(100%-6px)]">
          Masquer
        </ChunkyButton>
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
        Le tirage actuel sera remplacé : tout le monde devra découvrir son nouveau destinataire.
      </ConfirmModal>

      <ConfirmModal
        open={dialog === 'edit'}
        title="Modifier les joueurs ?"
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
