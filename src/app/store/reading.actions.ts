import { createAction, props } from '@ngrx/store'
import { Game } from '../services/games.service'

// Acción para agregar un videojuego a la lista de lectura
export const addToReadingList = createAction(
  '[Favorites] Leer ahora',
  props<{ game: Game }>(),
)

// Acción para quitar un videojuego de la lista de lectura
export const removeFromReadingList = createAction(
  '[Home] Quitar de la lista de lectura',
  props<{ gameId: number }>(),
)