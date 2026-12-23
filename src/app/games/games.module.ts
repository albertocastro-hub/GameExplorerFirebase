import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'
import { NativeScriptFormsModule } from '@nativescript/angular'
import { MinLengthValidatorDirective } from '../directives/min-length.validator'
import { GamesRoutingModule } from './games-routing.module'
import { GameListComponent } from './game-list/game-list.component'
import { GameDetailComponent } from './game-detail/game-detail.component'

@NgModule({
  imports: [
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  GamesRoutingModule,
],
declarations: [
  GameListComponent,
  GameDetailComponent,
  MinLengthValidatorDirective,
],
  schemas: [NO_ERRORS_SCHEMA],
})
export class GamesModule {}