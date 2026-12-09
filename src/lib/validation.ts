import type { Participant } from '../types'

/** Nombre minimum de participants pour lancer un tirage. */
export const MIN_PARTICIPANTS = 3

/** Longueur maximale d'un prénom. */
export const MAX_NAME_LENGTH = 30

/** Supprime les espaces superflus (début, fin et espaces multiples). */
export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

/**
 * Compare deux prénoms sans tenir compte de la casse
 * ("Lucas" = "lucas"), mais en distinguant les accents ("Léa" ≠ "Lea").
 */
export function isSameName(a: string, b: string): boolean {
  return normalizeName(a).localeCompare(normalizeName(b), 'fr', { sensitivity: 'accent' }) === 0
}

/**
 * Valide un prénom avant son ajout.
 * @returns un message d'erreur, ou `null` si le prénom est valide.
 */
export function validateName(rawName: string, participants: Participant[]): string | null {
  const name = normalizeName(rawName)

  if (name === '') {
    return 'Le prénom ne peut pas être vide.'
  }

  if (name.length > MAX_NAME_LENGTH) {
    return `Le prénom ne doit pas dépasser ${MAX_NAME_LENGTH} caractères.`
  }

  const duplicate = participants.find((participant) => isSameName(participant.name, name))
  if (duplicate) {
    return `« ${duplicate.name} » participe déjà.`
  }

  return null
}
