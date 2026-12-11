import animals from '../../assets/participants/animals.png'
import { ANIMALS, animalIndexOf } from '../../lib/animals'
import { cn } from '../../lib/cn'
import type { Participant } from '../../types'

interface AnimalAvatarProps {
  participant: Participant
  className?: string
}

/**
 * Pastille ronde avec l'animal du participant, découpé dans la planche `animals.png`.
 * La case est dimensionnée en % de la largeur du cercle : l'avatar s'adapte à toutes les tailles.
 */
export function AnimalAvatar({ participant, className }: AnimalAvatarProps) {
  const animal = ANIMALS[animalIndexOf(participant)]

  return (
    <span
      aria-hidden="true"
      className={cn('relative block aspect-square w-full overflow-hidden rounded-full', animal.bg, className)}
    >
      <span
        className="absolute left-1/2 block aspect-[2/3] -translate-x-1/2 bg-no-repeat"
        style={{
          width: `${animal.width * 100}%`,
          // Une marge en % est calculée sur la largeur du parent : le décalage suit la taille du cercle.
          marginTop: `${-animal.offset * animal.width * 100}%`,
          backgroundImage: `url(${animals})`,
          backgroundSize: '300% 200%',
          backgroundPosition: `${animal.col * 50}% ${animal.row * 100}%`,
        }}
      />
    </span>
  )
}
