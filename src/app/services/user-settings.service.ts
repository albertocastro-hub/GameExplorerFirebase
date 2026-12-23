import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

@Injectable({
  providedIn: 'root',
})
export class UserSettingsService {

  private readonly USERNAME_KEY = 'gameexplorer_username'

  getUsername(): string {
    return ApplicationSettings.getString(
      this.USERNAME_KEY,
      '',
    )
  }

  saveUsername(username: string): void {
    ApplicationSettings.setString(
      this.USERNAME_KEY,
      username.trim(),
    )
  }
}