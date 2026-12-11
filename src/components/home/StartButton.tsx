import { motion, type HTMLMotionProps } from 'motion/react'
import { cn } from '../../lib/cn'

/**
 * Gros bouton « en relief » de l'accueil (maquette Figma) :
 * face bordeaux posée sur une tranche plus sombre, qui s'enfonce au clic.
 */
export function StartButton({ className, type = 'button', ...props }: HTMLMotionProps<'button'>) {
  return (
    <motion.button
      type={type}
      initial={false}
      whileHover={{ y: -2 }}
      whileTap={{ y: 8, boxShadow: 'var(--shadow-berry-pressed)' }}
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      className={cn(
        'flex h-[61px] w-full cursor-pointer items-center justify-center rounded-[14px] bg-berry-700 px-6',
        'font-gummy text-[36px] leading-none font-extrabold text-white shadow-berry',
        'transition-colors hover:bg-[#82171a]',
        'focus-visible:outline-3 focus-visible:outline-offset-6 focus-visible:outline-gold-400',
        'md:h-[72px] md:text-[42px]',
        className,
      )}
      {...props}
    />
  )
}
