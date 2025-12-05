import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pollution } from '../models/pollution.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PollutionService {
  private apiUrl = `${environment.apiUrl}/pollutions`;

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  /**
   * Obtenir toutes les pollutions
   */
  getAllPollutions(): Observable<Pollution[]> {
    return this.http.get<Pollution[]>(this.apiUrl);
  }

  /**
   * Obtenir une pollution par son ID
   */
  getPollutionById(id: number): Observable<Pollution> {
    return this.http.get<Pollution>(`${this.apiUrl}/${id}`);
  }

  /**
   * Créer une nouvelle pollution
   */
  createPollution(pollution: Pollution): Observable<Pollution> {
    return this.http.post<Pollution>(this.apiUrl, pollution, this.httpOptions);
  }

  /**
   * Mettre à jour une pollution existante
   */
  updatePollution(id: number, pollution: Partial<Pollution>): Observable<Pollution> {
    return this.http.put<Pollution>(`${this.apiUrl}/${id}`, pollution, this.httpOptions);
  }

  /**
   * Supprimer une pollution
   */
  deletePollution(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
