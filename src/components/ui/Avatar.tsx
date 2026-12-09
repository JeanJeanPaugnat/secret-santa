import { cn } from '../../lib/cn'

const COLORS = [
  'bg-santa-500',
  'bg-pine-500',
  'bg-gold-500 text-night-900',
  'bg-night-700',
  'bg-santa-600',
  'bg-pine-600',
]

const SIZES = {
  md: 'size-10 text-lg',
  lg: 'size-14 text-2xl',
  xl: 'size-24 text-5xl',
}

/** Calcule un index de couleur stable à partir du prénom. */
function colorFor(name: string): string {
  let hash = 0
  for (const char of name.toLocaleLowerCase('fr')) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0
  }
  return COLORS[Math.abs(hash) % COLORS.length]
}

interface AvatarProps {
  name: string
  size?: keyof typeof SIZES
}

/** Pastille avec l'initiale du participant. */
export function Avatar({ name, size = 'md' }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full font-display font-bold text-snow',
        colorFor(name),
        SIZES[size],
      )}
    >
      {name.charAt(0).toLocaleUpperCase('fr')}
    </span>
  )
}
