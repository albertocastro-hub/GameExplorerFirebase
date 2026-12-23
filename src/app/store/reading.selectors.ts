import { createFeatureSelector, createSelector } from '@ngrx/store'

import { Game } from '../services/games.service'

// Obtener el estado global de la lista de lectura
export const selectReadingState =
  createFeatureSelector<Game[]>('reading')

// Selector para obtener los videojuegos
export const selectReadingList = createSelector(
  selectReadingState,
  (readingList) => readingList,
)