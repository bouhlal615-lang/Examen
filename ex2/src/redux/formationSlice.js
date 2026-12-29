import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  {
    id: 1,
    nomCandidat: 'Sara Amrani',
    formation: 'Développement Web',
    secteur: 'Informatique',
    duree: 3,
    statut: 'En attente',
  },
  {
    id: 2,
    nomCandidat: 'Youssef El Idrissi',
    formation: 'Marketing Digital',
    secteur: 'Commerce',
    duree: 2,
    statut: 'Acceptée',
  },
  {
    id: 3,
    nomCandidat: 'Imane Benali',
    formation: 'Gestion Comptable',
    secteur: 'Finance',
    duree: 4,
    statut: 'Refusée',
  },
]

const formationSlice = createSlice({
  name: 'formation',
  initialState,
  reducers: {
    ajouterDemande(state, action) {
      state.push(action.payload)
    },
    modifierStatut(state, action) {
      const demande = state.find((item) => item.id === action.payload.id)

      if (demande) {
        demande.statut = action.payload.statut
      }
    },
    supprimerDemande(state, action) {
      const index = state.findIndex(
        (item) => item.id === action.payload && item.statut === 'En attente',
      )

      if (index !== -1) {
        state.splice(index, 1)
      }
    },
  },
})

export const { ajouterDemande, modifierStatut, supprimerDemande } =
  formationSlice.actions

export default formationSlice.reducer
