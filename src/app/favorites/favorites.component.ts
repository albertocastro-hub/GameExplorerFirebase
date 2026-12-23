import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ObservableArray } from '@nativescript/core'
import { Store } from '@ngrx/store'

import { Game } from '../services/games.service'
import { FavoritesService } from '../services/favorites.service'
import { addToReadingList } from '../store/reading.actions'

@Component({
  standalone: false,
  selector: 'Favorites',
  templateUrl: './favorites.component.html',
})
export class FavoritesComponent implements OnInit {

  favorites = new ObservableArray<Game>()

  constructor(
    private favoritesService: FavoritesService,
    private store: Store,
  ) {}

  ngOnInit(): void {
    this.loadFavorites()
  }

  loadFavorites(): void {
    const savedFavorites = this.favoritesService.getFavorites()

    this.favorites.splice(
      0,
      this.favorites.length,
      ...savedFavorites,
    )
  }

  removeFavorite(game: Game): void {
    this.favoritesService.toggleFavorite(game)
    this.loadFavorites()
  }

  // Enviar videojuego al Store de Redux
  readNow(game: Game): void {
    this.store.dispatch(addToReadingList({ game }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}