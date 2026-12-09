import type { AppState, Screen } from '../types'

const STORAGE_KEY = 'secret-santa:v1'
const SCREENS: Screen[] = ['home', 'participants', 'draw']

/** Vérifie que les données lues correspondent bien à un état de l'application. */
function isAppState(data: unknown): data is AppState {
  if (typeof data !== 'object' || data === null) return false
  const state = data as Record<string, unknown>

  return (
    SCREENS.includes(state.screen as Screen) &&
    Array.isArray(state.participants) &&
    state.participants.every(
      (p) => typeof p?.id === 'string' && typeof p?.name === 'string',
    ) &&
    (state.assignments === null ||
      (typeof state.assignments === 'object' && !Array.isArray(state.assignments))) &&
    Array.isArray(state.revealedIds) &&
    state.revealedIds.every((id) => typeof id === 'string')
  )
}

/** Charge la session sauvegardée, ou `null` si absente ou invalide. */
export function loadState(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const data: unknown = JSON.parse(raw)
    if (!isAppState(data)) return null

    // On ne peut pas être sur l'écran de tirage sans tirage.
    if (data.screen === 'draw' && !data.assignments) {
      return { ...data, screen: 'participants' }
    }
    return data
  } catch {
    return null
  }
}

/** Sauvegarde la session (silencieux si le stockage est indisponible, ex. navigation privée). */
export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Stockage plein ou désactivé : l'application reste utilisable sans persistance.
  }
}
