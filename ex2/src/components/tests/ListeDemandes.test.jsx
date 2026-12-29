
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import reducer from '../../redux/formationSlice'
import ListeDemandes from '../ListeDemandes'

describe('ListeDemandes', () => {
  const createStore = (initialState) =>
    configureStore({
      reducer: { formation: reducer },
      preloadedState: { formation: initialState },
    })

  it('should display all demandes', () => {
    const store = createStore(undefined)

    render(
      <Provider store={store}>
        <ListeDemandes />
      </Provider>,
    )

    expect(screen.getByText('Sara Amrani')).toBeInTheDocument()
    expect(screen.getByText('Youssef El Idrissi')).toBeInTheDocument()
    expect(screen.getByText('Imane Benali')).toBeInTheDocument()
  })

  it('should accept a demande', () => {
    const store = createStore(undefined)

    render(
      <Provider store={store}>
        <ListeDemandes />
      </Provider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Accepter' })[0])

    expect(store.getState().formation[0].statut).toBe('Acceptée')
  })

  it('should refuse a demande', () => {
    const store = createStore(undefined)

    render(
      <Provider store={store}>
        <ListeDemandes />
      </Provider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Refuser' })[0])

    expect(store.getState().formation[0].statut).toBe('Refusée')
  })

  it('should delete a pending demande', () => {
    const store = createStore(undefined)

    render(
      <Provider store={store}>
        <ListeDemandes />
      </Provider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Supprimer' })[0])

    expect(store.getState().formation).toHaveLength(2)
  })

  it('should display empty message when there are no demandes', () => {
    const store = createStore([])

    render(
      <Provider store={store}>
        <ListeDemandes />
      </Provider>,
    )

    expect(screen.getByText('Aucune demande disponible.')).toBeInTheDocument()
  })
})
