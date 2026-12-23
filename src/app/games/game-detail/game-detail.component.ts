
import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { GamesService, Game } from '../../services/games.service'

@Component({
  standalone: false,
  selector: 'GameDetail',
  templateUrl: './game-detail.component.html',
})
export class GameDetailComponent implements OnInit {

  game: Game | undefined

  constructor(
    private route: ActivatedRoute,
    private gamesService: GamesService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id'])
    this.game = this.gamesService.getGameById(id)
  }

  goBack(): void {
    this.routerExtensions.back()
  }
}
