import { useEffect, useMemo, useReducer } from 'react'
import { pickAnimal } from '../lib/animals'
import { drawAssignments } from '../lib/draw'
import { createId } from '../lib/id'
import { loadState, saveState } from '../lib/storage'
import { normalizeName } from '../lib/validation'
import type { AppState, Assignments, Participant, Screen } from '../types'

const initialState: AppState = {
  screen: 'home',
  participants: [],
  assignments: null,
  revealedIds: [],
}

type Action =
  | { type: 'navigate'; screen: Screen }
  | { type: 'add'; participant: Omit<Participant, 'animal'> }
  | { type: 'remove'; id: string }
  | { type: 'drawn'; assignments: Assignments }
  | { type: 'revealed'; id: string }
  | { type: 'editParticipants' }
  | { type: 'newGame' }

/**
 * Reducer pur : toute la partie aléatoire (ids, tirage) est calculée
 * avant le dispatch pour rester compatible avec le StrictMode de React.
 */
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen }

    // Modifier la liste invalide un éventuel tirage existant.
    case 'add':
      return {
        ...state,
        // L'animal est choisi ici (déterministe) pour varier les avatars de la partie.
        participants: [...state.participants, { ...action.participant, animal: pickAnimal(state.participants) }],
        assignments: null,
        revealedIds: [],
      }

    case 'remove':
      return {
        ...state,
        participants: state.participants.filter((p) => p.id !== action.id),
        assignments: null,
        revealedIds: [],
      }

    case 'drawn':
      return { ...state, assignments: action.assignments, revealedIds: [], screen: 'draw' }

    case 'revealed':
      return state.revealedIds.includes(action.id)
        ? state
        : { ...state, revealedIds: [...state.revealedIds, action.id] }

    case 'editParticipants':
      return { ...state, assignments: null, revealedIds: [], screen: 'participants' }

    case 'newGame':
      return { ...initialState, screen: 'participants' }
  }
}

/**
 * Hook central de l'application : état + actions métier.
 * L'état est restauré depuis le localStorage au démarrage et sauvegardé à chaque changement.
 */
export function useSecretSanta() {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => loadState() ?? init)

  useEffect(() => {
    saveState(state)
  }, [state])

  const actions = useMemo(
    () => ({
      navigate: (screen: Screen) => dispatch({ type: 'navigate', screen }),
      addParticipant: (name: string) =>
        dispatch({ type: 'add', participant: { id: createId(), name: normalizeName(name) } }),
      removeParticipant: (id: string) => dispatch({ type: 'remove', id }),
      draw: (participants: Participant[]) =>
        dispatch({ type: 'drawn', assignments: drawAssignments(participants) }),
      markRevealed: (id: string) => dispatch({ type: 'revealed', id }),
      editParticipants: () => dispatch({ type: 'editParticipants' }),
      newGame: () => dispatch({ type: 'newGame' }),
    }),
    [],
  )

  return { state, actions }
}
