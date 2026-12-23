import { createReducer, on } from '@ngrx/store'

import { Game } from '../services/games.service'
import {
  addToReadingList,
  removeFromReadingList,
} from './reading.actions'

// Estado inicial: lista vacía
export const initialReadingState: Game[] = []

// Reducer: define cómo cambia el estado
export const readingReducer = createReducer(
  initialReadingState,

  // Agregar videojuego a la lista
  on(addToReadingList, (state, { game }) => {

    // Evitar videojuegos duplicados
    const alreadyExists = state.some(
      item => item.id === game.id,
    )

    if (alreadyExists) {
      return state
    }

    return [...state, game]
  }),

  // Quitar videojuego de la lista
  on(removeFromReadingList, (state, { gameId }) =>
    state.filter(game => game.id !== gameId),
  ),
)