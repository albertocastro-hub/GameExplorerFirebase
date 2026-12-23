import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

import { Game } from './games.service'

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {

  private readonly FAVORITES_KEY = 'gameexplorer_favorites'

  getFavorites(): Game[] {
    const savedFavorites = ApplicationSettings.getString(
      this.FAVORITES_KEY,
      '[]',
    )

    try {
      return JSON.parse(savedFavorites) as Game[]
    } catch {
      return []
    }
  }

  isFavorite(gameId: number): boolean {
    return this.getFavorites().some(game => game.id === gameId)
  }

  toggleFavorite(game: Game): void {
    const favorites = this.getFavorites()

    const index = favorites.findIndex(
      favorite => favorite.id === game.id,
    )

    if (index >= 0) {
      favorites.splice(index, 1)
    } else {
      favorites.push(game)
    }

    ApplicationSettings.setString(
      this.FAVORITES_KEY,
      JSON.stringify(favorites),
    )
  }
}