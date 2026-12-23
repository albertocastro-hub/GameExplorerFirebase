
import { Injectable } from '@angular/core'
import { ImageAsset, ImageSource } from '@nativescript/core'
import {
  takePicture,
  requestPermissions,
  isAvailable,
} from '@nativescript/camera'

@Injectable({
  providedIn: 'root',
})
export class CameraService {
  async takePhoto(): Promise<ImageSource | null> {
    try {
      if (!isAvailable()) {
        console.log('La cámara no está disponible')
        return null
      }

      const permissions = await requestPermissions()

      if (!permissions.Success) {
        console.log('No se concedieron los permisos necesarios para la cámara')
        return null
      }

      const photo: ImageAsset = await takePicture({
        width: 1280,
        height: 1280,
        keepAspectRatio: true,
        saveToGallery: true,
        cameraFacing: 'rear',
      })

      const imageSource = await ImageSource.fromAsset(photo)

      console.log('Fotografía capturada correctamente')
      return imageSource
    } catch (error) {
      console.error('Error al tomar fotografía:', error)
      return null
    }
  }
}
