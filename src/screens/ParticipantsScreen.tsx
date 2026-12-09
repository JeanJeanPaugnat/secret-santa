import { motion } from 'motion/react'
import { ParticipantForm } from '../components/participants/ParticipantForm'
import { ParticipantList } from '../components/participants/ParticipantList'
import { Button } from '../components/ui/Button'
import { ScreenHeader } from '../components/ui/ScreenHeader'
import { MIN_PARTICIPANTS } from '../lib/validation'
import type { Participant } from '../types'

interface ParticipantsScreenProps {
  participants: Participant[]
  onAdd: (name: string) => void
  onRemove: (id: string) => void
  onBack: () => void
  onDraw: () => void
}

/** Écran 2 : saisie des participants. */
export function ParticipantsScreen({ participants, onAdd, onRemove, onBack, onDraw }: ParticipantsScreenProps) {
  const missing = Math.max(0, MIN_PARTICIPANTS - participants.length)
  const canDraw = missing === 0

  return (
    <section className="flex min-h-dvh flex-col">
      <ScreenHeader
        title="Les participants"
        subtitle={`Ajoutez au moins ${MIN_PARTICIPANTS} prénoms.`}
        onBack={onBack}
      />

      <div className="flex-1 space-y-6 pb-6">
        <ParticipantForm participants={participants} onAdd={onAdd} />

        <div>
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="font-display text-xl font-semibold">Qui participe ?</h2>
            {/* Compteur animé : le badge « rebondit » à chaque changement */}
            <motion.span
              key={participants.length}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              className="rounded-full bg-gold-400 px-3 py-0.5 font-display font-bold text-night-900"
              aria-label={`${participants.length} participant${participants.length > 1 ? 's' : ''}`}
            >
              {participants.length}
            </motion.span>
          </div>
          <ParticipantList participants={participants} onRemove={onRemove} />
        </div>
      </div>

      {/* Mobile : bouton collé en bas de l'écran. Tablette / PC : dans le flux. */}
      <div className="sticky bottom-0 -mx-4 bg-linear-to-t from-night-900 from-60% to-transparent px-4 pt-8 pb-[max(1rem,env(safe-area-inset-bottom))] md:static md:mx-0 md:bg-none md:px-0 md:pb-10">
        <Button size="lg" fullWidth disabled={!canDraw} onClick={onDraw} className="md:mx-auto md:flex md:w-auto md:min-w-72">
          🎲 Lancer le tirage
        </Button>
        <p aria-live="polite" className="mt-2 text-center text-sm text-frost">
          {canDraw
            ? 'Tout le monde est là ? C’est parti !'
            : `Encore ${missing} participant${missing > 1 ? 's' : ''} pour lancer le tirage.`}
        </p>
      </div>
    </section>
  )
}
