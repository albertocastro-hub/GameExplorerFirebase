import '@angular/compiler'
import { Game } from '../services/games.service'

import {
  initialReadingState,
  readingReducer,
} from './reading.reducer'

import {
  addToReadingList,
  removeFromReadingList,
} from './reading.actions'

describe('Reading Reducer', () => {

  const testGame: Game = {
    id: 100,
    title: 'God of War',
    genre: 'Acción',
    platform: 'PlayStation',
    year: 2018,
    rating: 9.5,
    category: 'Aventura',
    description: 'Videojuego de prueba',
  }

  it('debe iniciar con una lista vacía', () => {
    expect(initialReadingState).toEqual([])
  })

  it('debe agregar un videojuego a la lista', () => {
    const state = readingReducer(
      initialReadingState,
      addToReadingList({ game: testGame }),
    )

    expect(state.length).toBe(1)
    expect(state[0]).toEqual(testGame)
  })

  it('no debe agregar videojuegos duplicados', () => {
    const stateWithGame = [testGame]

    const newState = readingReducer(
      stateWithGame,
      addToReadingList({ game: testGame }),
    )

    expect(newState.length).toBe(1)
    expect(newState).toBe(stateWithGame)
  })

  it('debe eliminar un videojuego de la lista', () => {
    const stateWithGame = [testGame]

    const newState = readingReducer(
      stateWithGame,
      removeFromReadingList({ gameId: 100 }),
    )

    expect(newState).toEqual([])
  })

})
