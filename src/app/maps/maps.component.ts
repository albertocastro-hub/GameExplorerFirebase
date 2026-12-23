
import { Component } from '@angular/core'
import {
  GoogleMap,
  MapReadyEvent,
} from '@nativescript/google-maps'

@Component({
  standalone: false,
  selector: 'Maps',
  templateUrl: './maps.component.html',
})
export class MapsComponent {
  latitude = 19.4326
  longitude = -99.1332
  zoom = 15

  onMapReady(event: MapReadyEvent): void {
    const map: GoogleMap = event.map

    map.addMarker({
      position: {
        lat: this.latitude,
        lng: this.longitude,
      },
      title: 'Zócalo de Ciudad de México',
      snippet: 'Plaza de la Constitución, Centro Histórico',
    })

    console.log('Google Maps cargado y marcador agregado')
  }
}
