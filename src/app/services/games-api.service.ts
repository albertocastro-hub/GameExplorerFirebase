import { Injectable } from '@angular/core'
import {
  HttpClient,
  HttpParams,
  HttpHeaders,
} from '@angular/common/http'
import { Observable } from 'rxjs'

import { API_CONFIG } from '../api.config'
import { Game } from './games.service'

export interface GamesApiResponse {
  success: boolean
  total: number
  games: Game[]
}

@Injectable({
  providedIn: 'root',
})
export class GamesApiService {

  private readonly apiUrl =
    API_CONFIG.BASE_URL + API_CONFIG.GAMES_ENDPOINT

  constructor(private http: HttpClient) {}

  searchGames(search: string = ''): Observable<GamesApiResponse> {
    const params = new HttpParams().set('search', search)

    const headers = new HttpHeaders({
      'ngrok-skip-browser-warning': 'true',
    })

    return this.http.get<any>(this.apiUrl, {
        params,
        headers,
        responseType: 'json',
    })
  }
}