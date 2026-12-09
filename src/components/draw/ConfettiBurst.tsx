import { motion } from 'motion/react'

const EMOJIS = ['✨', '❄️', '⭐', '🎉', '🎄', '❤️']

/** Particules calculées une fois : direction (angle) et distance aléatoires autour du centre. */
const PARTICLES = Array.from({ length: 18 }, (_, id) => {
  const angle = (id / 18) * Math.PI * 2 + Math.random() * 0.4
  const distance = 110 + Math.random() * 90
  return {
    id,
    emoji: EMOJIS[id % EMOJIS.length],
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    rotate: (Math.random() - 0.5) * 360,
    delay: Math.random() * 0.15,
  }
})

/** Explosion de particules festives lors de la révélation. */
export function ConfettiBurst() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute text-2xl"
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: particle.x, y: particle.y, scale: [0, 1.3, 1], opacity: [1, 1, 0], rotate: particle.rotate }}
          transition={{ duration: 1.2, delay: 0.35 + particle.delay, ease: 'easeOut' }}
        >
          {particle.emoji}
        </motion.span>
      ))}
    </div>
  )
}
