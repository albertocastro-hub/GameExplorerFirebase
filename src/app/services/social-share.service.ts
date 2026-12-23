
import { Injectable } from '@angular/core'
import { ImageSource } from '@nativescript/core'
import {
  shareText,
  shareImage,
} from '@nativescript/social-share'

@Injectable({
  providedIn: 'root',
})
export class SocialShareService {
  shareText(text: string): void {
    try {
      shareText(text, 'GameExplorer')
    } catch (error) {
      console.error('Error al compartir texto:', error)
    }
  }

  shareImage(
    image: ImageSource,
    caption: string = 'Compartido desde GameExplorer',
  ): void {
    try {
      shareImage(image, {
        subject: 'GameExplorer',
        caption,
        fileFormat: 'jpg',
      })
    } catch (error) {
      console.error('Error al compartir imagen:', error)
    }
  }
}
