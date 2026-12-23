
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core'

import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import {
  Application,
  ObservableArray,
  ImageSource,
} from '@nativescript/core'

import { Store } from '@ngrx/store'
import { Subscription } from 'rxjs'

import { UserSettingsService } from '../services/user-settings.service'
import { Game } from '../services/games.service'
import { selectReadingList } from '../store/reading.selectors'
import { removeFromReadingList } from '../store/reading.actions'

import { CameraService } from '../services/camera.service'
import { SocialShareService } from '../services/social-share.service'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit, OnDestroy {
  username = ''

  readingList = new ObservableArray<Game>()

  capturedImage: ImageSource | null = null

  private readingSubscription?: Subscription

  constructor(
    private userSettingsService: UserSettingsService,
    private cameraService: CameraService,
    private socialShareService: SocialShareService,
    private store: Store,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.username = this.userSettingsService.getUsername()

    this.readingSubscription = this.store
      .select(selectReadingList)
      .subscribe(games => {
        this.readingList.splice(
          0,
          this.readingList.length,
          ...games,
        )
      })
  }

  removeFromReading(game: Game): void {
    this.store.dispatch(
      removeFromReadingList({ gameId: game.id }),
    )
  }

  async takePhoto(): Promise<void> {
    const image = await this.cameraService.takePhoto()

    if (image) {
      this.capturedImage = image
      this.cdr.detectChanges()

      console.log('Fotografía lista para compartir')
    }
  }

  shareText(): void {
    this.socialShareService.shareText(
      '¡Estoy explorando videojuegos con Game Explorer!',
    )
  }

  sharePhoto(): void {
    if (!this.capturedImage) {
      console.log('Primero debes tomar una fotografía')
      return
    }

    this.socialShareService.shareImage(this.capturedImage)
  }

  ngOnDestroy(): void {
    this.readingSubscription?.unsubscribe()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
