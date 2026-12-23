import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { UserSettingsService } from '../services/user-settings.service'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {

  username = ''
  message = ''

  constructor(
    private userSettingsService: UserSettingsService,
  ) {}

  ngOnInit(): void {
    // Recuperar el nombre guardado al abrir Settings
    this.username = this.userSettingsService.getUsername()
  }

  saveUsername(): void {
    if (!this.username.trim()) {
      this.message = 'Escribe un nombre de usuario.'
      return
    }

    this.userSettingsService.saveUsername(this.username)

    this.username = this.userSettingsService.getUsername()
    this.message = 'Nombre de usuario guardado correctamente.'
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}