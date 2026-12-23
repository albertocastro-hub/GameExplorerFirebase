
import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { GameListComponent } from './game-list/game-list.component'
import { GameDetailComponent } from './game-detail/game-detail.component'

const routes: Routes = [
  {
    path: '',
    component: GameListComponent,
  },
  {
    path: 'detail/:id',
    component: GameDetailComponent,
  },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class GamesRoutingModule {}
