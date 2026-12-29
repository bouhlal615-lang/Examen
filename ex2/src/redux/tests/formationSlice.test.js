
import { describe, it, expect } from 'vitest'
import reducer, {
  ajouterDemande,
  modifierStatut,
  supprimerDemande,
} from '../formationSlice'

describe('formationSlice', () => {
  it('should return initial state with 3 demandes', () => {
    const state = reducer(undefined, { type: 'unknown' })
    expect(state).toHaveLength(3)
  })

  it('should add a new demande', () => {
    const demande = {
      id: 4,
      nomCandidat: 'Ali',
      formation: 'React',
      secteur: 'Informatique',
      duree: 3,
      statut: 'En attente',
    }

    const state = reducer(undefined, ajouterDemande(demande))

    expect(state).toHaveLength(4)
    expect(state[3]).toEqual(demande)
  })

  it('should modify demande status', () => {
    const state = reducer(
      undefined,
      modifierStatut({ id: 1, statut: 'AcceptÃ©e' }),
    )

    expect(state[0].statut).toBe('AcceptÃ©e')
  })

  it('should not modify an unknown demande', () => {
    const state = reducer(
      undefined,
      modifierStatut({ id: 99, statut: 'AcceptÃ©e' }),
    )

    expect(state).toHaveLength(3)
  })

  it('should delete a demande with pending status', () => {
    const state = reducer(undefined, supprimerDemande(1))

    expect(state).toHaveLength(2)
    expect(state.find((d) => d.id === 1)).toBeUndefined()
  })

  it('should not delete an accepted demande', () => {
    const state = reducer(undefined, supprimerDemande(2))

    expect(state).toHaveLength(3)
  })

  it('should not delete a refused demande', () => {
    const state = reducer(undefined, supprimerDemande(3))

    expect(state).toHaveLength(3)
  })
})
