import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BartResponse } from '@app/models/apiBartModel';
import { SimpsonsDetailModel } from '@app/models/apiDetailBartModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BartService {
  private baseUrl = 'https://thesimpsonsapi.com/api/characters';

  constructor(private _httpClient: HttpClient) {}

  getCharacters(): Observable<BartResponse> {
    return this._httpClient.get<BartResponse>(`${this.baseUrl}`)
  }

   getCharacterById(id: number): Observable<SimpsonsDetailModel> {
    return this._httpClient.get<SimpsonsDetailModel>(`${this.baseUrl}/${id}`);
  }
}
