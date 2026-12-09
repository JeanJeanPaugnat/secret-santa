import type { Assignments, Participant } from '../types'
import { MIN_PARTICIPANTS } from './validation'

/** Nombre maximum de tentatives avant d'utiliser la solution de repli. */
const MAX_ATTEMPTS = 1000

/**
 * Mélange de Fisher-Yates : renvoie une copie mélangée du tableau.
 * La fonction `random` est injectable pour faciliter les tests.
 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** Vérifie qu'un tirage est valide : tout le monde donne et reçoit exactement une fois, jamais à soi-même. */
export function isValidDraw(participants: Participant[], assignments: Assignments): boolean {
  const ids = participants.map((participant) => participant.id)
  const receivers = ids.map((id) => assignments[id])

  return (
    receivers.every((receiver, index) => receiver !== undefined && receiver !== ids[index]) &&
    new Set(receivers).size === ids.length &&
    receivers.every((receiver) => ids.includes(receiver))
  )
}

/**
 * Effectue le tirage au sort du Secret Santa.
 *
 * Méthode : on mélange la liste des destinataires jusqu'à obtenir un
 * « dérangement » (permutation où personne n'est à sa place, donc personne
 * ne se tire lui-même). Chaque dérangement a ainsi la même probabilité
 * d'apparaître, et il faut en moyenne moins de 3 essais (≈ e).
 */
export function drawAssignments(
  participants: Participant[],
  random: () => number = Math.random,
): Assignments {
  if (participants.length < MIN_PARTICIPANTS) {
    throw new Error(`Il faut au moins ${MIN_PARTICIPANTS} participants pour effectuer le tirage.`)
  }

  const ids = participants.map((participant) => participant.id)

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const receivers = shuffle(ids, random)
    if (receivers.every((receiver, index) => receiver !== ids[index])) {
      return Object.fromEntries(ids.map((id, index) => [id, receivers[index]]))
    }
  }

  // Repli (statistiquement improbable) : chacun offre au suivant dans une liste mélangée.
  const shuffled = shuffle(ids, random)
  return Object.fromEntries(
    shuffled.map((id, index) => [id, shuffled[(index + 1) % shuffled.length]]),
  )
}
