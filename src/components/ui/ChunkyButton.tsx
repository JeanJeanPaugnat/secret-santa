import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Tone = 'berry' | 'cherry' | 'leaf' | 'lagoon'
type Size = 'md' | 'form' | 'lg'

/** Couleur de la face + couleur de la tranche (`--edge`), reprises de la maquette Figma. */
const TONES: Record<Tone, string> = {
  berry: 'bg-berry-700 [--edge:var(--color-berry-900)]',
  cherry: 'bg-cherry-500 [--edge:var(--color-cherry-800)]',
  leaf: 'bg-leaf-500 [--edge:var(--color-leaf-800)]',
  lagoon: 'bg-lagoon-500 [--edge:var(--color-lagoon-800)]',
}

/**
 * La tranche est dessinée avec deux ombres (liseré tout autour + épaisseur en bas) :
 * elle ne prend pas de place dans la mise en page, d'où les marges qui la compensent.
 * Au clic, la face descend et la tranche s'affine : le bouton « s'enfonce ».
 */
const SIZES: Record<Size, string> = {
  md: cn(
    'mt-0.5 mb-[9px] h-[47px] rounded-[10px] px-3.5 text-2xl',
    'shadow-[0_0_0_2px_var(--edge),0_7px_0_2px_var(--edge)]',
    'enabled:active:translate-y-[5px] enabled:active:shadow-[0_0_0_2px_var(--edge),0_2px_0_2px_var(--edge)]',
  ),
  /** Bouton de formulaire (« Valider ») : face moyenne, tranche épaisse. */
  form: cn(
    'mt-[3px] mb-[14px] h-[51px] rounded-[15px] px-6 text-2xl',
    'shadow-[0_0_0_3px_var(--edge),0_11px_0_3px_var(--edge)]',
    'enabled:active:translate-y-2 enabled:active:shadow-[0_0_0_3px_var(--edge),0_3px_0_3px_var(--edge)]',
  ),
  lg: cn(
    'mt-[3px] mb-[14px] h-[61px] rounded-[14px] px-6 text-[36px] md:h-[72px] md:text-[42px]',
    'shadow-[0_0_0_3px_var(--edge),0_11px_0_3px_var(--edge)]',
    'enabled:active:translate-y-2 enabled:active:shadow-[0_0_0_3px_var(--edge),0_3px_0_3px_var(--edge)]',
  ),
}

interface ChunkyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: Tone
  size?: Size
}

/** Bouton « en relief » de la direction artistique Figma (accueil, écran des joueurs…). */
export function ChunkyButton({ tone = 'berry', size = 'lg', type = 'button', className, ...props }: ChunkyButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex cursor-pointer items-center justify-center gap-3 font-gummy leading-none font-extrabold whitespace-nowrap text-white',
        'transition-[translate,box-shadow,filter] duration-100 ease-out enabled:hover:brightness-110',
        'focus-visible:outline-3 focus-visible:outline-offset-6 focus-visible:outline-gold-400',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:saturate-50',
        TONES[tone],
        SIZES[size],
        className,
      )}
      {...props}
    />
  )
}
