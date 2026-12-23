
import { Injectable } from '@angular/core'
import { firebase } from '@nativescript/firebase-core'
import {
  AuthorizationStatus,
  RemoteMessage,
} from '@nativescript/firebase-messaging'
import { Toasty } from '@triniwiz/nativescript-toasty'

@Injectable({
  providedIn: 'root',
})
export class FirebaseMessagingService {
  private messaging = firebase().messaging()

  async initialize(): Promise<string | null> {
    try {
      const permission = await this.messaging.requestPermission()

      console.log(
        'Estado del permiso FCM:',
        AuthorizationStatus[permission],
      )

      if (
        permission !== AuthorizationStatus.AUTHORIZED &&
        permission !== AuthorizationStatus.PROVISIONAL
      ) {
        console.log('Permiso de notificaciones no autorizado')
        return null
      }

      if (!this.messaging.isDeviceRegisteredForRemoteMessages) {
        await this.messaging.registerDeviceForRemoteMessages()
      }

      const token = await this.messaging.getToken()

      console.log('TOKEN FCM:', token)

      return token
    } catch (error) {
      console.error('Error al obtener el token FCM:', error)
      return null
    }
  }

  listenToMessages(
    callback?: (message: RemoteMessage) => void,
  ): void {
    this.messaging.onMessage((message: RemoteMessage) => {
      console.log('Notificación recibida:', message)

      const title =
        message.notification?.title || 'GameExplorer'

      const body =
        message.notification?.body ||
        'Tienes una nueva notificación'

      new Toasty({
        text: `${title}: ${body}`,
      }).show()

      callback?.(message)
    })
  }

  listenToNotificationTaps(
    callback: (message: RemoteMessage) => void,
  ): void {
    this.messaging.onNotificationTap(
      (message: RemoteMessage) => {
        console.log('Notificación seleccionada:', message)
        callback(message)
      },
    )
  }
}
