import type { Participant } from '../types'

/**
 * Les 6 animaux de la planche `animals.png` (grille 3 × 2).
 * `width` : largeur d'une case de la planche, relative au cercle de l'avatar.
 * `offset` : hauteur de case masquée au-dessus du cercle, relative à la largeur de la case.
 * Les réglages reprennent les cadrages de la maquette Figma.
 */
export const ANIMALS = [
  { name: 'renne', col: 0, row: 0, width: 0.93, offset: 0.3, bg: 'bg-avatar-pine' },
  { name: 'renard', col: 1, row: 0, width: 1.03, offset: 0.37, bg: 'bg-avatar-plum' },
  { name: 'ours', col: 2, row: 0, width: 1.03, offset: 0.37, bg: 'bg-avatar-sea' },
  { name: 'pingouin', col: 0, row: 1, width: 1.08, offset: 0.16, bg: 'bg-berry-700' },
  { name: 'lapin', col: 1, row: 1, width: 1.08, offset: 0, bg: 'bg-avatar-sea' },
  { name: 'écureuil', col: 2, row: 1, width: 1.08, offset: 0.12, bg: 'bg-avatar-pine' },
] as const

export type Animal = (typeof ANIMALS)[number]

/** Animal le moins utilisé (le premier en cas d'égalité) : on varie au maximum les avatars. */
export function pickAnimal(participants: Participant[]): number {
  const counts = ANIMALS.map(() => 0)
  for (const participant of participants) {
    counts[animalIndexOf(participant)] += 1
  }
  return counts.indexOf(Math.min(...counts))
}

/** Index de l'animal d'un participant (repli stable sur le prénom pour les anciennes sessions). */
export function animalIndexOf(participant: Participant): number {
  if (participant.animal !== undefined && ANIMALS[participant.animal]) return participant.animal

  let hash = 0
  for (const char of participant.name.toLocaleLowerCase('fr')) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0
  }
  return Math.abs(hash) % ANIMALS.length
}
