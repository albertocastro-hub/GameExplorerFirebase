
import { Injectable } from '@angular/core'

export interface Game {
  id: number
  title: string
  genre: string
  category: string
  platform: string
  description: string
  year: number
  rating: number
}

@Injectable({
  providedIn: 'root',
})
export class GamesService {

  private games: Game[] = [
    {
      id: 1,
      title: 'Elden Ring',
      genre: 'RPG',
      category: 'Aventura',
      platform: 'PC',
      description: 'Un RPG de mundo abierto desarrollado por FromSoftware.',
      year: 2022,
      rating: 9.5,
    },
    {
      id: 2,
      title: 'Minecraft',
      genre: 'Sandbox',
      category: 'Creatividad',
      platform: 'PC',
      description: 'Explora mundos, construye estructuras y sobrevive.',
      year: 2011,
      rating: 9.0,
    },
    {
      id: 3,
      title: 'Resident Evil 4',
      genre: 'Survival Horror',
      category: 'Terror',
      platform: 'PC',
      description: 'Una aventura de supervivencia y terror.',
      year: 2023,
      rating: 9.2,
    },
    {
      id: 4,
      title: 'The Witcher 3',
      genre: 'RPG',
      category: 'Aventura',
      platform: 'PC',
      description: 'Acompaña a Geralt en una aventura de fantasía.',
      year: 2015,
      rating: 9.7,
    },
    {
      id: 5,
      title: 'Forza Horizon 5',
      genre: 'Carreras',
      category: 'Deportes',
      platform: 'Xbox',
      description: 'Compite en carreras dentro de un mundo abierto.',
      year: 2021,
      rating: 9.0,
    },
  ]

  getGames(): Game[] {
    return [...this.games]
  }
  
  setGames(games: Game[]): void {
    this.games = [...games]
  }

  getGameById(id: number): Game | undefined {
    return this.games.find(game => game.id === id)
  }

  addRandomGame(): Game {
    const randomGames = [
      {
        title: 'Cyberpunk 2077',
        genre: 'RPG',
        category: 'Aventura',
        platform: 'PC',
        description: 'Explora Night City en una aventura futurista.',
        year: 2020,
        rating: 8.8,
      },
      {
        title: 'Hollow Knight',
        genre: 'Metroidvania',
        category: 'Aventura',
        platform: 'PC',
        description: 'Descubre un reino subterráneo lleno de misterios.',
        year: 2017,
        rating: 9.1,
      },
      {
        title: 'Dead Space',
        genre: 'Survival Horror',
        category: 'Terror',
        platform: 'PC',
        description: 'Sobrevive a una aterradora experiencia espacial.',
        year: 2023,
        rating: 8.9,
      },
    ]

    const selected = randomGames[
      Math.floor(Math.random() * randomGames.length)
    ]

    const newGame: Game = {
      id: Date.now(),
      ...selected,
    }

    this.games.push(newGame)

    return newGame
  }

  updateCategory(id: number, category: string): void {
    const game = this.getGameById(id)

    if (game) {
      game.category = category
    }
  }
}
