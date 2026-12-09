import { AnimatePresence, motion } from 'motion/react'
import type { Participant } from '../../types'
import { Avatar } from '../ui/Avatar'

interface ParticipantListProps {
  participants: Participant[]
  onRemove: (id: string) => void
}

/**
 * Liste des participants avec animations d'entrée / sortie.
 * `layout` fait glisser les éléments restants quand un nom est retiré.
 */
export function ParticipantList({ participants, onRemove }: ParticipantListProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {participants.length === 0 ? (
        <motion.div
          key="empty"
          className="flex flex-col items-center gap-2 rounded-card border-2 border-dashed border-snow/15 px-6 py-10 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <span aria-hidden="true" className="text-4xl">
            ⛄
          </span>
          <p className="font-display text-lg font-semibold">Personne pour l'instant…</p>
          <p className="text-sm text-frost">Ajoutez le premier prénom pour commencer.</p>
        </motion.div>
      ) : (
        <motion.ul key="list" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label="Participants">
          <AnimatePresence initial={false} mode="popLayout">
            {participants.map((participant) => (
              <motion.li
                key={participant.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: 80 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="flex items-center gap-3 rounded-2xl bg-snow/5 p-2 ring-1 ring-snow/10 backdrop-blur-sm"
              >
                <Avatar name={participant.name} />
                <span className="flex-1 truncate font-medium">{participant.name}</span>
                <motion.button
                  type="button"
                  onClick={() => onRemove(participant.id)}
                  aria-label={`Retirer ${participant.name}`}
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.85 }}
                  className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-frost transition-colors hover:bg-santa-500/20 hover:text-santa-400 focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  ✕
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </AnimatePresence>
  )
}
