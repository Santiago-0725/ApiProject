import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RickDetailResponse } from '@app/models/apiDetailRickModel';
import { RickResponse } from '@app/models/apiRickListModel';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class RickService {

  private baseUrl = "https://rickandmortyapi.com/api/character";

  constructor(private _httpClient: HttpClient) {}

  getCharacters(): Observable<RickResponse> {
    return this._httpClient.get<RickResponse>(`${this.baseUrl}`);
  }

  getCharactersById(id: number | string): Observable<RickDetailResponse> {
    return this._httpClient.get<RickDetailResponse>(`${this.baseUrl}/${id}`);
  }
}
