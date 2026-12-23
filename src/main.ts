
import {
  platformNativeScript,
  runNativeScriptAngularApp,
  registerElement,
} from '@nativescript/angular'

import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { firebase } from '@nativescript/firebase-core'

import { AppModule } from './app/app.module'
import { FirebaseMessagingService } from './app/services/firebase-messaging.service'

registerElement('PullToRefresh', () => PullToRefresh)

async function startApp(): Promise<void> {
  try {
    await firebase().initializeApp()
    console.log('Firebase inicializado correctamente')

    const messagingService = new FirebaseMessagingService()

    await messagingService.initialize()

    messagingService.listenToMessages()

    messagingService.listenToNotificationTaps((message) => {
      console.log('Se abrió una notificación:', message)
    })

  } catch (error) {
    console.error('Error al iniciar Firebase:', error)
  }

  runNativeScriptAngularApp({
    appModuleBootstrap: () => platformNativeScript().bootstrapModule(AppModule),
  })
}

startApp()
