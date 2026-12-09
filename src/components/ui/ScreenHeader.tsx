import { motion } from 'motion/react'
import type { ReactNode } from 'react'

interface ScreenHeaderProps {
  title: string
  subtitle?: ReactNode
  onBack?: () => void
}

/** En-tête commun aux écrans : bouton retour + titre. */
export function ScreenHeader({ title, subtitle, onBack }: ScreenHeaderProps) {
  return (
    <header className="flex items-start gap-3 pt-6 pb-4 md:gap-4 md:pt-10 md:pb-8">
      {onBack && (
        <motion.button
          type="button"
          onClick={onBack}
          aria-label="Retour"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.9 }}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-snow/10 text-xl ring-1 ring-snow/15 transition-colors hover:bg-snow/20 focus-visible:outline-2 focus-visible:outline-gold-400"
        >
          ←
        </motion.button>
      )}
      <div>
        <h1 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-1 text-frost md:text-lg">{subtitle}</p>}
      </div>
    </header>
  )
}
