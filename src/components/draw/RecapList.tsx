import { motion } from 'motion/react'
import type { Assignments, Participant } from '../../types'
import { AnimalAvatar } from '../ui/AnimalAvatar'

interface RecapListProps {
  participants: Participant[]
  assignments: Assignments
}

/** Récapitulatif complet du tirage (vue organisateur), dans le style des feuilles blanches Figma. */
export function RecapList({ participants, assignments }: RecapListProps) {
  const byId = new Map(participants.map((participant) => [participant.id, participant]))

  return (
    <ul className="flex flex-col gap-2">
      {participants.map((giver, index) => {
        const receiver = byId.get(assignments[giver.id])
        return (
          <motion.li
            key={giver.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-2 rounded-[15px] bg-ink/5 p-2 font-gummy text-lg"
          >
            <AnimalAvatar participant={giver} className="w-9 shrink-0" />
            <span className="min-w-0 flex-1 truncate font-bold text-ink">{giver.name}</span>
            <span aria-hidden="true">🎁</span>
            <span className="sr-only">offre un cadeau à</span>
            <span className="min-w-0 flex-1 truncate text-right font-extrabold text-cherry-500">{receiver?.name}</span>
            {receiver && <AnimalAvatar participant={receiver} className="w-9 shrink-0" />}
          </motion.li>
        )
      })}
    </ul>
  )
}
