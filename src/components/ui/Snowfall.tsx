import { motion, useReducedMotion } from 'motion/react'

/** Flocons générés une seule fois au chargement du module (rendu pur). */
const FLAKES = Array.from({ length: 40 }, (_, id) => {
  const duration = 10 + Math.random() * 12
  return {
    id,
    left: Math.random() * 100,
    size: 2 + Math.random() * 4,
    opacity: 0.25 + Math.random() * 0.55,
    drift: (Math.random() - 0.5) * 80,
    duration,
    delay: Math.random() * duration,
  }
})

/** Décor : neige qui tombe en arrière-plan (désactivée si l'utilisateur réduit les animations). */
export function Snowfall() {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {FLAKES.map((flake) => (
        <motion.span
          key={flake.id}
          className="absolute -top-4 rounded-full bg-snow"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
          animate={{ y: ['0vh', '110vh'], x: [0, flake.drift, 0] }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
