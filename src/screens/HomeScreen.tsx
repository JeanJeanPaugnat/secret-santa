import { motion, type Variants } from 'motion/react'
import { useState } from 'react'
import illustration from '../assets/home/home-illustration.jpg'
import logo from '../assets/home/logo-secret-santa.svg'
import { ChunkyButton } from '../components/ui/ChunkyButton'
import { ConfirmModal } from '../components/ui/ConfirmModal'

const rise: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 180, damping: 18, delay: 0.35 } },
}

interface HomeScreenProps {
  /** Une partie est déjà en cours (participants enregistrés). */
  hasSession: boolean
  onStart: () => void
  onNewGame: () => void
}

/**
 * Écran 1 : accueil illustré (maquette Figma « iPhone 17 - 3 »).
 * - Mobile / tablette : illustration plein écran, logo en haut, bouton posé sur la neige en bas.
 * - PC : illustration à gauche, logo + bouton à droite sur fond sapin.
 */
export function HomeScreen({ hasSession, onStart, onNewGame }: HomeScreenProps) {
  const [confirmNewGame, setConfirmNewGame] = useState(false)

  return (
    <section className="relative isolate min-h-dvh overflow-hidden bg-forest-950 lg:grid lg:grid-cols-2">
      {/* Illustration + dégradé neigeux sous le bouton */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 lg:relative lg:z-auto lg:h-dvh">
        <motion.img
          src={illustration}
          alt=""
          // Mobile : cadrage de la maquette (image à ~119 % de large, décalée vers le haut).
          // Tablette / PC : l'image couvre son conteneur.
          className="-mt-[30.6%] -ml-[9.7%] block w-[119.4%] max-w-none md:m-0 md:size-full md:max-w-full md:object-cover md:object-[50%_75%] lg:object-[50%_60%]"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[35%] md:h-[26%] bg-linear-to-t from-slush-400 from-40% via-slush-200 via-65% to-transparent to-82% lg:hidden" />
      </div>

      <div className="flex min-h-dvh flex-col items-center justify-between px-6 pt-5 pb-[max(3.75rem,env(safe-area-inset-bottom))] md:pt-14 md:pb-20 lg:justify-center lg:gap-20 lg:px-12">
        <motion.h1
          initial={{ opacity: 0, y: -60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 12 }}
          className="w-[86%] max-w-[345px] md:max-w-[460px] lg:w-full lg:max-w-[520px]"
        >
          <img src={logo} alt="Secret Santa" width={345} height={160} className="h-auto w-full" />
        </motion.h1>

        <motion.div
          variants={rise}
          initial="hidden"
          animate="visible"
          className="flex w-full max-w-[299px] flex-col items-center gap-5 md:max-w-[360px]"
        >
          <ChunkyButton tone="cherry" onClick={onStart} className="w-full">
            {hasSession ? 'Reprendre' : 'Démarrer'}
          </ChunkyButton>
          {hasSession && (
            <button
              type="button"
              onClick={() => setConfirmNewGame(true)}
              className="mt-3 cursor-pointer rounded-full px-4 py-2 font-gummy text-base text-cherry-800 underline hover:text-cherry-500 focus-visible:outline-2 focus-visible:outline-cherry-800 lg:text-frost"
            >
              Nouvelle partie
            </button>
          )}
        </motion.div>
      </div>

      <ConfirmModal
        open={confirmNewGame}
        title="Nouvelle partie ?"
        confirmLabel="Effacer"
        tone="danger"
        variant="sheet"
        onCancel={() => setConfirmNewGame(false)}
        onConfirm={() => {
          setConfirmNewGame(false)
          onNewGame()
        }}
      >
        La liste des participants et le tirage en cours seront supprimés.
      </ConfirmModal>
    </section>
  )
}
