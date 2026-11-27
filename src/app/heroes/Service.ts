import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators'; // <-- IMPORTANTE

@Injectable({
  providedIn: 'root'
})
export class DragonBallService {
  private baseUrl = 'https://dragonball-api.com/api';

  constructor(private http: HttpClient) { }

  getCharacters(page: number = 1, limit: number = 10): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());
      
    return this.http.get(`${this.baseUrl}/characters`, { params }).pipe(
      timeout(8000) // Si la API tarda más de 8 segundos, cancela la petición
    );
  }

  getCharacterById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/characters/${id}`).pipe(
      timeout(8000)
    );
  }

  filterCharacters(filters: { name?: string; race?: string; gender?: string; affiliation?: string }): Observable<any> {
    let params = new HttpParams();
    if (filters.name) params = params.set('name', filters.name);
    if (filters.race) params = params.set('race', filters.race);
    if (filters.gender) params = params.set('gender', filters.gender);
    if (filters.affiliation) params = params.set('affiliation', filters.affiliation);
    
    return this.http.get(`${this.baseUrl}/characters`, { params }).pipe(
      timeout(8000)
    );
  }
}