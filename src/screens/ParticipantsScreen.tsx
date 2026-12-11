import { useState } from 'react'
import arrowLeft from '../assets/participants/icon-arrow-left.svg'
import plus from '../assets/participants/icon-plus.svg'
import { ParticipantForm } from '../components/participants/ParticipantForm'
import { ParticipantList } from '../components/participants/ParticipantList'
import { Button } from '../components/ui/Button'
import { ChunkyButton } from '../components/ui/ChunkyButton'
import { Modal } from '../components/ui/Modal'
import { MIN_PARTICIPANTS } from '../lib/validation'
import type { Participant } from '../types'

interface ParticipantsScreenProps {
  participants: Participant[]
  onAdd: (name: string) => void
  onRemove: (id: string) => void
  onBack: () => void
  onDraw: () => void
}

/**
 * Écran 2 : ajout des joueurs (maquette Figma « iPhone 17 - 7 »).
 * Mobile : boutons pleine largeur, bouton de tirage collé en bas (sous le pouce).
 * Tablette / PC : contenu centré, grille plus large, boutons à largeur fixe.
 */
export function ParticipantsScreen({ participants, onAdd, onRemove, onBack, onDraw }: ParticipantsScreenProps) {
  const [adding, setAdding] = useState(false)
  const missing = Math.max(0, MIN_PARTICIPANTS - participants.length)
  const canDraw = missing === 0

  return (
    <section className="flex min-h-dvh flex-col bg-dusk-900">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-[29px] md:max-w-2xl md:px-10 lg:max-w-5xl">
        <header className="flex items-start gap-[25px] pt-[31px] pb-[55px] md:gap-6 md:pt-12 md:pb-14">
          <ChunkyButton tone="lagoon" size="md" onClick={onBack} aria-label="Retour" className="w-[49px] shrink-0 px-0">
            <img src={arrowLeft} alt="" width={25} height={25} />
          </ChunkyButton>
          <ChunkyButton
            tone="leaf"
            size="md"
            onClick={() => setAdding(true)}
            className="min-w-0 flex-1 justify-between md:flex-none md:gap-6 md:px-6"
          >
            <img src={plus} alt="" width={25} height={25} />
            <span className="truncate">Ajouter un joueur</span>
          </ChunkyButton>
        </header>

        <div className="flex-1 px-3.5 pb-8 md:px-0">
          <ParticipantList participants={participants} onRemove={onRemove} />
        </div>

        {/* Mobile : bouton collé en bas de l'écran. Tablette / PC : dans le flux, centré. */}
        <div className="sticky bottom-0 -mx-[29px] bg-linear-to-t from-dusk-900 from-70% to-transparent px-[41px] pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:static md:mx-auto md:w-full md:max-w-sm md:bg-none md:px-0 md:pb-14">
          <p aria-live="polite" className="mb-3 min-h-6 text-center font-gummy text-lg text-frost">
            {canDraw ? '' : `Encore ${missing} joueur${missing > 1 ? 's' : ''} pour lancer le tirage.`}
          </p>
          <ChunkyButton tone="cherry" disabled={!canDraw} onClick={onDraw} className="w-full">
            Tirage au sort
          </ChunkyButton>
        </div>
      </div>

      <Modal open={adding} title="Ajouter un joueur" onClose={() => setAdding(false)}>
        <ParticipantForm participants={participants} onAdd={onAdd} />
        <p className="mt-4 text-sm text-frost">
          {participants.length} joueur{participants.length > 1 ? 's' : ''} dans la partie. Ajoutez-en
          plusieurs à la suite avec la touche Entrée.
        </p>
        <Button variant="secondary" fullWidth onClick={() => setAdding(false)} className="mt-6">
          Terminé
        </Button>
      </Modal>
    </section>
  )
}
