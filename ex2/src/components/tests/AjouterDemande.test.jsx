
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { beforeEach } from 'vitest'
import reducer from '../../redux/formationSlice'
import AjouterDemande from '../AjouterDemande'

describe('AjouterDemande', () => {
  let store

  beforeEach(() => {
    store = configureStore({
      reducer: { formation: reducer },
    })
  })

  const renderComponent = () =>
    render(
      <Provider store={store}>
        <AjouterDemande />
      </Provider>,
    )

  it('should display the form', () => {
    renderComponent()

    expect(screen.getByText('Ajouter une demande')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ajouter' })).toBeInTheDocument()
  })

  it('should display an error when fields are empty', () => {
    renderComponent()

    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))

    expect(
      screen.getByText('Veuillez remplir tous les champs.'),
    ).toBeInTheDocument()

    expect(store.getState().formation).toHaveLength(3)
  })

  it('should add a demande successfully', () => {
    renderComponent()

    const inputs = screen.getAllByRole('spinbutton').length
      ? [
          ...screen.getAllByRole('textbox'),
          ...screen.getAllByRole('spinbutton'),
        ]
      : screen.getAllByRole('textbox')

    fireEvent.change(inputs[0], { target: { value: 'Ahmed' } })
    fireEvent.change(inputs[1], { target: { value: 'React' } })
    fireEvent.change(inputs[2], { target: { value: 'Informatique' } })
    fireEvent.change(inputs[3], { target: { value: '6' } })

    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))

    const demandes = store.getState().formation

    expect(demandes).toHaveLength(4)
    expect(demandes[3].nomCandidat).toBe('Ahmed')
    expect(demandes[3].statut).toBe('En attente')
    expect(demandes[3].duree).toBe(6)
  })
})
