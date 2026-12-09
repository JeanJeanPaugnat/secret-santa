import { describe, expect, it } from 'vitest'
import type { Participant } from '../types'
import { drawAssignments, isValidDraw, shuffle } from './draw'

const makeParticipants = (count: number): Participant[] =>
  Array.from({ length: count }, (_, i) => ({ id: `id-${i}`, name: `Personne ${i}` }))

describe('shuffle', () => {
  it('conserve tous les éléments sans modifier le tableau source', () => {
    const source = [1, 2, 3, 4, 5]
    const result = shuffle(source)
    expect(result).toHaveLength(5)
    expect([...result].sort()).toEqual(source)
    expect(source).toEqual([1, 2, 3, 4, 5])
  })
})

describe('drawAssignments', () => {
  it('refuse un tirage avec moins de 3 participants', () => {
    expect(() => drawAssignments(makeParticipants(2))).toThrow()
  })

  it.each([3, 4, 5, 10, 30])('produit un tirage valide pour %i participants', (count) => {
    const participants = makeParticipants(count)
    for (let run = 0; run < 200; run++) {
      const assignments = drawAssignments(participants)
      expect(isValidDraw(participants, assignments)).toBe(true)
    }
  })

  it("utilise la solution de repli si l'aléatoire ne donne jamais de dérangement", () => {
    // random() = 0.999… => shuffle renvoie toujours la liste dans l'ordre (personne n'est déplacé)
    const participants = makeParticipants(4)
    const assignments = drawAssignments(participants, () => 0.9999)
    expect(isValidDraw(participants, assignments)).toBe(true)
  })
})

describe('isValidDraw', () => {
  const participants = makeParticipants(3)

  it("détecte quelqu'un qui s'offre un cadeau", () => {
    expect(isValidDraw(participants, { 'id-0': 'id-0', 'id-1': 'id-2', 'id-2': 'id-1' })).toBe(false)
  })

  it('détecte un destinataire en double', () => {
    expect(isValidDraw(participants, { 'id-0': 'id-1', 'id-1': 'id-0', 'id-2': 'id-0' })).toBe(false)
  })
})
