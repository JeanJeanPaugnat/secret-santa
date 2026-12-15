import { AnimatePresence, motion, useAnimate, useReducedMotion, type Variants } from 'motion/react'
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import giftShadow from '../../assets/draw/gift-shadow.svg'
import lightRays from '../../assets/draw/light-rays.svg'
import type { Participant } from '../../types'
import { AnimalAvatar } from '../ui/AnimalAvatar'
import { ChunkyButton } from '../ui/ChunkyButton'
import { GiftBurst } from './GiftBurst'
import { GiftSprite } from './GiftSprite'

interface RevealDialogProps {
  giver: Participant | null
  receiver: Participant | null
  onDone: () => void
}

/** Plein écran d'ouverture du cadeau, lancé par le bouton « Ouvrir » de l'écran du tirage. */
export function RevealDialog({ giver, receiver, onDone }: RevealDialogProps) {
  return createPortal(
    <AnimatePresence>
      {giver && receiver && (
        // `key` : la scène repart de zéro pour chaque joueur.
        <GiftOpening key={giver.id} giver={giver} receiver={receiver} onDone={onDone} />
      )}
    </AnimatePresence>,
    document.body,
  )
}

/**
 * drop : le cadeau tombe et s'écrase sur le sol ;
 * idle : il attend qu'on le touche ;
 * charging : il tremble de plus en plus fort et se met à briller ;
 * open : flash, cadeau ouvert, rayons, confettis et sortie du destinataire.
 */
type Phase = 'drop' | 'idle' | 'charging' | 'open'

interface GiftOpeningProps {
  giver: Participant
  receiver: Participant
  onDone: () => void
}

/** Le prénom apparaît lettre par lettre, chaque lettre rebondit. */
const nameContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.75 } },
}
const nameLetter: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 500, damping: 14 } },
}

/**
 * Scène inspirée des ouvertures de coffres des jeux mobiles, avec les visuels de la maquette Figma
 * (« iPhone 17 - 5 » : cadeau fermé sur le sol ; « iPhone 17 - 6 » : cadeau ouvert, rayons, destinataire).
 *
 * Les éléments du cadeau sont placés en % d'un plan de 402 × 869 (le cadre Figma), ancré en bas de l'écran.
 * Sa largeur `--s` est limitée par la hauteur de l'écran pour que tout tienne sur les petits téléphones.
 */
function GiftOpening({ giver, receiver, onDone }: GiftOpeningProps) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>(reduceMotion ? 'idle' : 'drop')
  // Le bouton final n'existe qu'une fois la révélation jouée : pas de fermeture accidentelle avant.
  const [canClose, setCanClose] = useState(false)
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const sceneRef = useRef<HTMLDivElement>(null)
  const giftRef = useRef<HTMLButtonElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  // Bloque le défilement de la page tant que la scène est affichée.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Chute du cadeau : accélération, écrasement à l'impact, petit tremblement de l'écran.
  useEffect(() => {
    if (reduceMotion) return
    let cancelled = false
    const run = async () => {
      const gift = giftRef.current
      const scene = sceneRef.current
      if (!gift || !scene) return
      await animate(gift, { y: ['-120vh', '0vh'] }, { duration: 0.55, ease: [0.55, 0, 1, 0.45] })
      animate(scene, { y: [0, 10, -5, 2, 0] }, { duration: 0.4 })
      await animate(gift, { scaleX: [1, 1.22, 0.92, 1.04, 1], scaleY: [1, 0.72, 1.12, 0.97, 1] }, { duration: 0.6 })
      if (!cancelled) setPhase('idle')
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [animate, reduceMotion])

  useEffect(() => {
    if (phase !== 'open') return
    const timer = window.setTimeout(() => setCanClose(true), reduceMotion ? 0 : 1800)
    return () => window.clearTimeout(timer)
  }, [phase, reduceMotion])

  // Le cadeau prend le focus dès qu'il peut être ouvert (clavier : Entrée / Espace).
  useEffect(() => {
    if (phase === 'idle') giftRef.current?.focus()
  }, [phase])

  async function openGift() {
    if (phase !== 'idle') return
    setPhase('charging')
    const gift = giftRef.current
    const glow = glowRef.current
    const flash = flashRef.current

    if (!reduceMotion && gift && glow && flash) {
      // Montée en tension : tremblements de plus en plus forts, le cadeau gonfle et s'illumine.
      animate(glow, { opacity: [0, 1], scale: [0.3, 1.7] }, { duration: 1.2, ease: 'easeIn' })
      await animate(
        gift,
        {
          rotate: [0, -3, 3, -5, 5, -8, 8, -11, 11, -14, 0],
          scale: [1, 1.02, 1.04, 1.06, 1.08, 1.1, 1.13, 1.16, 1.19, 1.22, 1.28],
          filter: ['brightness(1)', 'brightness(1.3)', 'brightness(2.2)'],
        },
        { duration: 1.2, ease: 'easeIn' },
      )
      // Flash blanc : on change de décor pendant qu'il masque l'écran.
      await animate(flash, { opacity: [0, 1] }, { duration: 0.12 })
      setPhase('open')
      void animate(flash, { opacity: 0 }, { duration: 0.7, ease: 'easeOut' })
    } else {
      setPhase('open')
    }
  }

  const opened = phase === 'open'

  return (
    <motion.div
      ref={scope}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 overflow-hidden bg-dusk-900 select-none"
      style={{ '--s': 'min(100vw, 52dvh)' } as CSSProperties}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <h2 id={titleId} className="sr-only">
        Cadeau de {giver.name}
      </h2>

      {/* Sol (même échelle que le plan du cadeau) */}
      <div className="absolute inset-x-0 bottom-0 h-[calc(var(--s)*0.296)] bg-white/24" />

      {/* Plan du cadeau, ancré en bas et centré */}
      <div ref={sceneRef} className="absolute bottom-0 left-1/2 aspect-[402/869] w-(--s) -translate-x-1/2">
        {/* Rayons de lumière (ils sortent du cadeau ouvert) */}
        <AnimatePresence>
          {opened && (
            <motion.div
              className="absolute top-[-24.86%] left-[-35.57%] h-[106.96%] w-[165.8%]"
              style={{ transformOrigin: '50% 100%' }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 90, damping: 14 }}
            >
              <motion.img
                src={lightRays}
                alt=""
                width={666.5}
                height={929.5}
                className="size-full"
                style={{ transformOrigin: '50% 100%' }}
                animate={{ rotate: [-2.5, 2.5], opacity: [0.85, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Halo qui grossit pendant la charge */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="absolute top-[76%] left-1/2 aspect-square w-[90%] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_225_0/0.75),rgb(255_225_0/0)_65%)] opacity-0"
        />

        {/* Ombre portée sur le sol */}
        <img
          src={giftShadow}
          alt=""
          width={266.2}
          height={333.2}
          className="absolute top-[86.64%] left-[43.76%] h-auto w-[66.22%] -scale-x-100"
        />

        {opened ? (
          <>
            {/* Cadeau ouvert */}
            <motion.div
              className="absolute top-[46.26%] left-[-18.41%] w-[148.01%]"
              style={{ transformOrigin: '50% 100%' }}
              initial={reduceMotion ? false : { scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 12 }}
            >
              <GiftSprite crop="red-open" />
            </motion.div>
            {!reduceMotion && <GiftBurst className="top-[62%] left-[46%]" />}
          </>
        ) : (
          <motion.button
            ref={giftRef}
            type="button"
            onClick={openGift}
            disabled={phase !== 'idle'}
            aria-label="Ouvrir le cadeau"
            className="absolute top-[54.55%] left-[2.74%] w-[94.28%] cursor-pointer rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-400 disabled:cursor-default"
            style={{ transformOrigin: '50% 100%' }}
            initial={{ y: reduceMotion ? '0vh' : '-120vh' }}
          >
            {/* Respiration pendant l'attente */}
            <motion.span
              className="block"
              style={{ transformOrigin: '50% 100%' }}
              animate={phase === 'idle' ? { scaleY: [1, 1.04, 1], scaleX: [1, 0.98, 1] } : { scaleY: 1, scaleX: 1 }}
              transition={phase === 'idle' ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
            >
              <GiftSprite crop="red-closed" />
            </motion.span>
          </motion.button>
        )}
      </div>

      {/* Haut de l'écran : invitation, puis destinataire */}
      <div className="absolute inset-x-0 top-[clamp(20px,8dvh,69px)] flex flex-col items-center px-6 text-center font-gummy">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="invite"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: phase === 'drop' ? 0 : 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="pt-[8dvh]"
            >
              <p className="text-2xl text-frost md:text-3xl">{giver.name},</p>
              <motion.p
                className="mt-1 text-[40px] leading-tight font-extrabold text-white md:text-5xl"
                animate={phase === 'idle' ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                transition={{ duration: 1.1, repeat: phase === 'idle' ? Infinity : 0 }}
              >
                Touche le cadeau !
              </motion.p>
            </motion.div>
          ) : (
            // Anti-spoiler : le prénom du destinataire n'est inséré dans la page qu'à l'ouverture.
            <motion.div key="receiver" aria-live="polite" className="flex flex-col items-center gap-1">
              <motion.p
                className="mb-2 text-xl text-frost md:text-2xl"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Tu offres un cadeau à
              </motion.p>
              {/* L'avatar jaillit du cadeau en tournoyant */}
              <motion.div
                className="w-[min(246px,28dvh)] md:w-[min(280px,30dvh)]"
                initial={reduceMotion ? false : { y: '45dvh', scale: 0.1, rotate: -40, opacity: 0 }}
                animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 130, damping: 13, delay: 0.15 }}
              >
                <AnimalAvatar participant={receiver} className="shadow-[0_0_60px_rgb(255_225_0/0.55)]" />
              </motion.div>
              <motion.p
                className="max-w-full text-[40px] leading-tight text-white md:text-5xl"
                variants={nameContainer}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate="visible"
                aria-label={receiver.name}
              >
                {Array.from(receiver.name).map((letter, index) => (
                  <motion.span key={index} variants={nameLetter} aria-hidden="true" className="inline-block whitespace-pre">
                    {letter}
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bouton final, une fois la révélation terminée */}
      {canClose && (
        <motion.div
          className="absolute inset-x-0 bottom-0 mx-auto max-w-sm px-[41px] pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        >
          <ChunkyButton tone="leaf" size="form" onClick={onDone} autoFocus className="mx-[3px] w-[calc(100%-6px)]">
            C’est noté, je cache
          </ChunkyButton>
        </motion.div>
      )}

      {/* Flash blanc de l'ouverture */}
      <div ref={flashRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white opacity-0" />
    </motion.div>
  )
}
