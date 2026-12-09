import { motion } from 'motion/react'

/**
 * Composant racine de l'application.
 * Pour l'instant : écran de vérification de la stack (Tailwind + Motion).
 */
function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center md:gap-8 lg:gap-10">
      <motion.span
        className="text-6xl md:text-7xl lg:text-8xl"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 15 }}
        aria-hidden="true"
      >
        🎁
      </motion.span>

      <motion.h1
        className="font-display text-4xl font-bold text-gold-400 md:text-5xl lg:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Secret Santa
      </motion.h1>

      <motion.p
        className="max-w-sm text-frost md:max-w-md md:text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Projet initialisé avec React, Vite, Tailwind CSS et Motion.
      </motion.p>
    </main>
  )
}

export default App
