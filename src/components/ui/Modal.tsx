import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'

/**
 * `night` : panneau sombre (écrans historiques).
 * `card` : carte blanche de la maquette Figma, sur un voile flouté.
 * `sheet` : feuille blanche de la maquette Figma, ancrée en bas sur mobile, centrée dès la tablette.
 */
type Variant = 'night' | 'card' | 'sheet'

const OVERLAY: Record<Variant, string> = {
  night: 'items-end bg-night-950/80 p-3 backdrop-blur-sm md:items-center md:p-6',
  card: 'items-center bg-black/37 p-6 backdrop-blur-[6px]',
  sheet: 'items-end bg-black/37 backdrop-blur-[6px] md:items-center md:p-6',
}

const PANEL: Record<Variant, string> = {
  night:
    'max-w-md rounded-card bg-night-800 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl ring-1 ring-snow/10 md:max-w-lg md:p-8',
  card: 'max-w-[354px] rounded-[29px] bg-white p-[30px] text-ink shadow-2xl md:max-w-[420px] md:p-10',
  sheet:
    'rounded-t-[25px] bg-white px-[26px] pt-[31px] pb-[max(31px,env(safe-area-inset-bottom))] text-ink shadow-2xl md:max-w-[440px] md:rounded-[25px] md:p-10',
}

const TITLE: Record<Variant, string> = {
  night: 'font-display text-2xl font-bold md:text-3xl',
  card: 'font-display text-2xl font-bold md:text-3xl',
  sheet: 'font-gummy text-[32px] leading-tight font-extrabold',
}

/** Espace entre le titre et le contenu. */
const BODY: Record<Variant, string> = {
  night: 'mt-4',
  card: 'mt-4',
  sheet: 'mt-[13px]',
}

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  variant?: Variant
  /** Titre lu par les lecteurs d'écran mais non affiché (la maquette n'en montre pas). */
  hideTitle?: boolean
}

/**
 * Fenêtre modale accessible.
 * Mobile : panneau ancré en bas de l'écran (plus facile à atteindre au pouce).
 * Tablette / PC : centrée.
 */
export function Modal({ open, onClose, title, children, variant = 'night', hideTitle = false }: ModalProps) {
  const titleId = useId()

  // Fermeture avec la touche Échap + blocage du scroll de la page.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          className={cn('fixed inset-0 z-50 flex justify-center', OVERLAY[variant])}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn('max-h-[85dvh] w-full overflow-y-auto', PANEL[variant])}
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id={titleId} className={cn(TITLE[variant], hideTitle && 'sr-only')}>
              {title}
            </h2>
            <div className={cn(!hideTitle && BODY[variant])}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
