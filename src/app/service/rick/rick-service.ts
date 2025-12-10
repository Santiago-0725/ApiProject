import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RickService {

  private baseUrl: string = "https://rickandmortyapi.com/api/character";

  constructor(private _httpClient: HttpClient) {}

  getCharacters(): Observable<any> {
    return this._httpClient.get<any>(this.baseUrl);
  }
}
