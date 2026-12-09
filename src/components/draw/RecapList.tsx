import { motion } from 'motion/react'
import type { Assignments, Participant } from '../../types'

interface RecapListProps {
  participants: Participant[]
  assignments: Assignments
}

/** Récapitulatif complet du tirage (vue organisateur). */
export function RecapList({ participants, assignments }: RecapListProps) {
  const nameById = new Map(participants.map((participant) => [participant.id, participant.name]))

  return (
    <ul className="space-y-2">
      {participants.map((participant, index) => (
        <motion.li
          key={participant.id}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          className="flex items-center gap-3 rounded-2xl bg-snow/5 p-3"
        >
          <span className="min-w-0 flex-1 truncate font-medium">{participant.name}</span>
          <span aria-hidden="true">🎁 →</span>
          <span className="sr-only">offre un cadeau à</span>
          <span className="min-w-0 flex-1 truncate text-right font-display font-semibold text-gold-400">
            {nameById.get(assignments[participant.id])}
          </span>
        </motion.li>
      ))}
    </ul>
  )
}
