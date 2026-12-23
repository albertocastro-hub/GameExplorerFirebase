
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptModule } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'
import { provideHttpClient, withXhr } from '@angular/common/http'
import { StoreModule } from '@ngrx/store'
import { GoogleMapsModule } from '@nativescript/google-maps/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { readingReducer } from './store/reading.reducer'

@NgModule({
  bootstrap: [AppComponent],

  imports: [
    AppRoutingModule,
    NativeScriptModule,
    NativeScriptUISideDrawerModule,
    GoogleMapsModule,

    StoreModule.forRoot({
      reading: readingReducer,
    }),
  ],

  providers: [
    provideHttpClient(withXhr()),
  ],

  declarations: [AppComponent],

  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
