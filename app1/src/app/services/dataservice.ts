import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=151';

  constructor(private http: HttpClient) {}

  obtenerPersonajes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  obtenerDetallePokemon(url: string): Observable<any> {
    return this.http.get(url);
  }
}