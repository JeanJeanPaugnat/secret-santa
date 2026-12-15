/** Un participant au Secret Santa. */
export interface Participant {
  id: string
  name: string
  /** Index de l'avatar animal (voir `lib/animals.ts`). Absent dans les anciennes sessions. */
  animal?: number
}

/**
 * Résultat du tirage : pour chaque id de donneur, l'id de la personne
 * à qui il offre un cadeau.
 */
export type Assignments = Record<string, string>

/** Les différents écrans de l'application. */
export type Screen = 'home' | 'participants' | 'draw'

/** État global de l'application (persisté dans le localStorage). */
export interface AppState {
  screen: Screen
  participants: Participant[]
  assignments: Assignments | null
  /** Ids des participants ayant déjà découvert leur destinataire. */
  revealedIds: string[]
}
