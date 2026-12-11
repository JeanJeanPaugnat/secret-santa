import { AnimatePresence, motion } from 'motion/react'
import type { Participant } from '../../types'
import { AnimalAvatar } from '../ui/AnimalAvatar'

interface ParticipantListProps {
  participants: Participant[]
  onRemove: (id: string) => void
}

/**
 * Grille des joueurs (avatar animal + prénom), avec animations d'entrée / sortie.
 * Mobile : 3 colonnes (maquette Figma) → tablette : 4 → PC : 6.
 * `layout` fait glisser les avatars restants quand un joueur est retiré.
 */
export function ParticipantList({ participants, onRemove }: ParticipantListProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {participants.length === 0 ? (
        <motion.div
          key="empty"
          className="flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-white/15 px-6 py-12 text-center font-gummy"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <p className="text-2xl font-bold text-white">Aucun joueur pour l'instant…</p>
          <p className="text-lg text-frost">Appuyez sur « Ajouter un joueur » pour commencer.</p>
        </motion.div>
      ) : (
        <motion.ul
          key="list"
          aria-label="Joueurs"
          className="grid grid-cols-3 gap-x-[29px] gap-y-[15px] md:grid-cols-4 md:gap-x-10 md:gap-y-6 lg:grid-cols-6"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {participants.map((participant) => (
              <motion.li
                key={participant.id}
                layout
                initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="relative flex min-w-0 flex-col items-center gap-1"
              >
                <AnimalAvatar participant={participant} />
                <span className="w-full truncate text-center font-gummy text-xl text-white md:text-2xl">
                  {participant.name}
                </span>
                <motion.button
                  type="button"
                  onClick={() => onRemove(participant.id)}
                  aria-label={`Retirer ${participant.name}`}
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.85 }}
                  className="absolute top-0 -right-1 grid size-7 cursor-pointer before:absolute before:-inset-1.5 before:content-[''] place-items-center rounded-full bg-cherry-500 text-xs font-bold text-white ring-3 ring-dusk-900 transition-colors hover:bg-cherry-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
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
