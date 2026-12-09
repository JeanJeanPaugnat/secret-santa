import { describe, expect, it } from 'vitest'
import { normalizeName, validateName } from './validation'

const participants = [
  { id: '1', name: 'Lucas' },
  { id: '2', name: 'Léa' },
]

describe('validateName', () => {
  it('refuse un prénom vide ou composé uniquement d’espaces', () => {
    expect(validateName('', participants)).not.toBeNull()
    expect(validateName('   ', participants)).not.toBeNull()
  })

  it('refuse les doublons sans tenir compte de la casse', () => {
    expect(validateName('lucas', participants)).not.toBeNull()
    expect(validateName('  LUCAS ', participants)).not.toBeNull()
  })

  it('distingue les prénoms qui diffèrent par un accent', () => {
    expect(validateName('Lea', participants)).toBeNull()
  })

  it('accepte un nouveau prénom', () => {
    expect(validateName('Emma', participants)).toBeNull()
  })

  it('refuse un prénom trop long', () => {
    expect(validateName('a'.repeat(31), participants)).not.toBeNull()
  })
})

describe('normalizeName', () => {
  it('supprime les espaces superflus', () => {
    expect(normalizeName('  Jean   Pierre ')).toBe('Jean Pierre')
  })
})
