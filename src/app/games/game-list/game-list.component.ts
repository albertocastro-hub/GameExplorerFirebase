
import { Component, OnInit, NgZone } from '@angular/core'
import { Application, Dialogs } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { RouterExtensions } from '@nativescript/angular'
import { ObservableArray } from '@nativescript/core'
import { GamesService, Game } from '../../services/games.service'
import { GamesApiService } from '../../services/games-api.service'
import { FavoritesService } from '../../services/favorites.service'

@Component({
  standalone: false,
  selector: 'GameList',
  templateUrl: './game-list.component.html',
  styleUrls: ['./game-list.component.scss'],
})
export class GameListComponent implements OnInit {

  games = new ObservableArray<Game>()
  searchText = ''
  isRefreshing = false
  isLoading = false
  errorMessage = ''

  constructor(
    private gamesService: GamesService,
    private gamesApiService: GamesApiService,
    private routerExtensions: RouterExtensions,
    private ngZone: NgZone,
    private favoritesService: FavoritesService,
  ) {}

  
    ngOnInit(): void {
      this.loadGames()
    }
  // Consultar videojuegos desde Express

loadGames(): void {
  this.isLoading = true
  this.errorMessage = ''

  this.gamesApiService.searchGames().subscribe({
    next: (response) => {
      this.ngZone.run(() => {
        this.games.splice(
          0,
          this.games.length,
          ...response.games,
        )

        this.gamesService.setGames(response.games)
        this.isLoading = false

        console.log('JUEGOS CARGADOS:', this.games.length)
      })
    },
    error: (error) => {
      this.ngZone.run(() => {
        console.error('Error al consultar la API:', error)
        this.errorMessage = 'No fue posible conectar con el servidor.'
        this.isLoading = false
      })
    },
  })
}

  // Buscar videojuegos mediante la API
searchGames(): void {
  this.isLoading = true
  this.errorMessage = ''

  this.gamesApiService.searchGames(this.searchText).subscribe({
    next: (response) => {
      this.ngZone.run(() => {
        this.games.splice(
          0,
          this.games.length,
          ...response.games,
        )

        this.gamesService.setGames(response.games)
        this.isLoading = false
      })
    },
    error: (error) => {
      this.ngZone.run(() => {
        console.error('Error al buscar videojuegos:', error)
        this.errorMessage = 'No fue posible realizar la búsqueda.'
        this.isLoading = false
      })
    },
  })
}

get filteredGames(): ObservableArray<Game> {
  return this.games
}

  onRefresh(args: any): void {
    const pullRefresh = args.object

    this.searchGames()

    pullRefresh.refreshing = false
  }

  openGame(game: Game): void {
    this.routerExtensions.navigate(['/games/detail', game.id], {
      transition: {
        name: 'slide',
        duration: 200,
      },
    })
  }

  onGameLongPress(game: Game): void {
    const context = Application.android.context

    android.widget.Toast.makeText(
      context,
      `Mantuiste presionado: ${game.title}`,
      android.widget.Toast.LENGTH_SHORT,
    ).show()
  }

  animateButton(args: any): void {
    const button = args.object

    button.animate({
      rotate: 360,
      duration: 600,
    }).then(() => {
      button.rotate = 0
    })
  }

  onItemTap(args: any): void {
    const selectedGame = args.view?.bindingContext

    if (selectedGame) {
      this.openGame(selectedGame)
    }
  }

  changeCategory(game: Game): void {
    Dialogs.action({
      message: `Selecciona una categoría para ${game.title}`,
      cancelButtonText: 'Cancelar',
      actions: [
        'Aventura',
        'Terror',
        'Deportes',
        'Creatividad',
        'Acción',
      ],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        this.gamesService.updateCategory(game.id, result)
        this.games.splice(
         0,
         this.games.length,
         ...this.gamesService.getGames(),
        )
        const context = Application.android.context

        android.widget.Toast.makeText(
          context,
          `${game.title}: categoría ${result}`,
          android.widget.Toast.LENGTH_SHORT,
        ).show()
      }
    })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer
    sideDrawer.showDrawer()
  }
  isFavorite(game: Game): boolean {
  return this.favoritesService.isFavorite(game.id)
}

  toggleFavorite(game: Game): void {
    this.favoritesService.toggleFavorite(game)
  }
}
