import { motion } from 'motion/react'
import arrowLeft from '../../assets/participants/icon-arrow-left.svg'
import type { Assignments, Participant } from '../../types'
import { AnimalAvatar } from '../ui/AnimalAvatar'
import { ChunkyButton } from '../ui/ChunkyButton'

interface RecapScreenProps {
  participants: Participant[]
  assignments: Assignments
  onBack: () => void
}

/**
 * Récapitulatif complet du tirage, vue organisateur (maquette Figma « iPhone 17 - 10 »).
 * Mobile : une paire « qui offre → qui reçoit » par ligne, aussi grande que l'écran le permet.
 * Tablette / PC : 2 colonnes, avatars encore plus grands.
 */
export function RecapScreen({ participants, assignments, onBack }: RecapScreenProps) {
  const byId = new Map(participants.map((participant) => [participant.id, participant]))

  return (
    <motion.section
      className="flex min-h-dvh flex-col bg-dusk-900"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-[29px] md:max-w-3xl md:px-10 lg:max-w-5xl">
        <header className="flex items-start gap-[38px] pt-[31px] md:items-center md:pt-12">
          <ChunkyButton tone="lagoon" size="md" onClick={onBack} aria-label="Retour" className="w-[49px] shrink-0 px-0">
            <img src={arrowLeft} alt="" width={25} height={25} />
          </ChunkyButton>
          <h1 className="font-gummy text-[36px] leading-[0.85] font-extrabold text-white md:leading-tight">
            Récapitulatif du tirage
          </h1>
        </header>

        <ul className="grid gap-[41px] pt-16 pb-14 md:grid-cols-2 md:gap-x-10 md:gap-y-14 md:pt-16">
          {participants.map((giver, index) => {
            const receiver = byId.get(assignments[giver.id])
            if (!receiver) return null
            return (
              <motion.li
                key={giver.id}
                className="flex items-center justify-center gap-[13px] md:gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.15 + index * 0.06 }}
              >
                <RecapPlayer participant={giver} />
                <img src={arrowLeft} alt="" width={25} height={25} className="size-8 shrink-0 rotate-180 md:size-10" />
                <span className="sr-only">offre un cadeau à</span>
                <RecapPlayer participant={receiver} />
              </motion.li>
            )
          })}
        </ul>
      </div>
    </motion.section>
  )
}

function RecapPlayer({ participant }: { participant: Participant }) {
  return (
    // Mobile : marges (58px) + flèche et espaces (58px) déduites, chaque avatar prend la moitié du reste (130px max).
    <span className="flex w-[min(130px,calc((100vw-116px)/2))] shrink-0 flex-col items-center gap-1.5 md:w-[124px] lg:w-[170px]">
      <AnimalAvatar participant={participant} />
      <span className="w-full truncate text-center font-gummy text-2xl text-white lg:text-[28px]">{participant.name}</span>
    </span>
  )
}
