import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GokuDetailResponse } from '@app/models/apiDetailGokuModel';
import { GokuResponse } from '@app/models/apiGokuModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GokuService {
  private baseUrl = 'https://dragonball-api.com/api/characters';

  constructor(private _httpClient: HttpClient) {}

  getCharacters(): Observable<GokuResponse> {
    return this._httpClient.get<GokuResponse>(`${this.baseUrl}`)
  }

  getCharacterById(id: number) : Observable<GokuDetailResponse>{
    return this._httpClient.get<GokuDetailResponse>(`${this.baseUrl}/${id}`)
  }
}
