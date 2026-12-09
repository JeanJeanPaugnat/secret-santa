import { motion, type HTMLMotionProps } from 'motion/react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-santa-500 text-snow shadow-lg shadow-santa-600/30 hover:bg-santa-400',
  secondary: 'bg-snow/10 text-snow ring-1 ring-inset ring-snow/20 hover:bg-snow/15',
  ghost: 'text-frost hover:bg-snow/5 hover:text-snow',
  danger: 'bg-santa-600/15 text-santa-400 ring-1 ring-inset ring-santa-400/40 hover:bg-santa-600/25',
}

const SIZES: Record<Size, string> = {
  md: 'min-h-11 px-5 text-base',
  lg: 'min-h-14 px-7 text-lg',
}

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

/** Bouton de l'application, avec micro-interactions Motion au survol et au clic. */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled,
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-display font-semibold transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400',
        'disabled:cursor-not-allowed disabled:opacity-40',
        VARIANTS[variant],
        SIZES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
}
