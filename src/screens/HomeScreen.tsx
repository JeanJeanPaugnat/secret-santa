import { motion, type Variants } from 'motion/react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { ConfirmModal } from '../components/ui/ConfirmModal'

const STEPS = [
  { emoji: '✍️', title: 'Ajoutez', text: 'les prénoms de tous les participants.' },
  { emoji: '🎲', title: 'Tirez au sort', text: 'personne ne peut se piocher lui-même.' },
  { emoji: '🤫', title: 'Révélez', text: "chacun son tour, en se passant l'appareil." },
]

/** Orchestration de l'animation d'entrée : les enfants apparaissent en cascade. */
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

const word: Variants = {
  hidden: { opacity: 0, y: 40, rotate: -6 },
  visible: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 220, damping: 14 } },
}

interface HomeScreenProps {
  /** Une partie est déjà en cours (participants enregistrés). */
  hasSession: boolean
  onStart: () => void
  onNewGame: () => void
}

/** Écran 1 : présentation du concept et accès à la configuration. */
export function HomeScreen({ hasSession, onStart, onNewGame }: HomeScreenProps) {
  const [confirmNewGame, setConfirmNewGame] = useState(false)

  return (
    <motion.section
      className="flex min-h-dvh flex-col items-center justify-center gap-8 py-12 text-center md:gap-10 lg:gap-12"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {/* Cadeau qui tombe puis flotte doucement */}
      <motion.div
        aria-hidden="true"
        className="text-7xl drop-shadow-[0_0_30px_rgb(255_209_102/0.45)] md:text-8xl lg:text-9xl"
        initial={{ y: -200, rotate: -25, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 9 }}
      >
        <motion.span
          className="inline-block"
          animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        >
          🎁
        </motion.span>
      </motion.div>

      <div>
        <h1 className="flex flex-col font-display text-6xl leading-none font-bold sm:flex-row sm:gap-4 md:text-7xl lg:text-8xl">
          <motion.span variants={word} className="text-snow">
            Secret
          </motion.span>
          <motion.span variants={word} className="text-santa-400">
            Santa
          </motion.span>
        </h1>
        <motion.p variants={item} className="mx-auto mt-4 max-w-xs text-lg text-frost md:max-w-md md:text-xl">
          Le tirage au sort des cadeaux, sur un seul téléphone, sans aucun spoiler.
        </motion.p>
      </div>

      {/* Les 3 étapes : en colonne sur mobile, en ligne à partir de la tablette */}
      <motion.ol variants={container} className="grid w-full gap-3 md:grid-cols-3 md:gap-4">
        {STEPS.map((step, index) => (
          <motion.li
            key={step.title}
            variants={item}
            className="flex items-center gap-4 rounded-card bg-snow/5 p-4 text-left ring-1 ring-snow/10 backdrop-blur-sm md:flex-col md:p-6 md:text-center"
          >
            <span aria-hidden="true" className="text-3xl md:text-4xl">
              {step.emoji}
            </span>
            <p>
              <span className="block font-display text-lg font-semibold text-gold-400">
                {index + 1}. {step.title}
              </span>
              <span className="text-frost">{step.text}</span>
            </p>
          </motion.li>
        ))}
      </motion.ol>

      <motion.div variants={item} className="flex w-full flex-col items-center gap-3 sm:w-auto">
        <Button size="lg" onClick={onStart} className="w-full shadow-glow sm:w-auto sm:min-w-64">
          {hasSession ? 'Reprendre la partie' : 'Organiser un tirage'}
        </Button>
        {hasSession && (
          <Button variant="ghost" onClick={() => setConfirmNewGame(true)}>
            Nouvelle partie
          </Button>
        )}
      </motion.div>

      <ConfirmModal
        open={confirmNewGame}
        title="Nouvelle partie ?"
        confirmLabel="Tout effacer"
        tone="danger"
        onCancel={() => setConfirmNewGame(false)}
        onConfirm={() => {
          setConfirmNewGame(false)
          onNewGame()
        }}
      >
        La liste des participants et le tirage en cours seront supprimés.
      </ConfirmModal>
    </motion.section>
  )
}
