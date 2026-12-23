import { NgModule } from '@angular/core'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { FavoritesComponent } from './favorites.component'

@NgModule({
  imports: [
    NativeScriptRouterModule.forChild([
      {
        path: '',
        component: FavoritesComponent,
      },
    ]),
  ],
  exports: [NativeScriptRouterModule],
})
export class FavoritesRoutingModule {}