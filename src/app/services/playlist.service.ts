import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ListaRequest, ListaResponse } from '../models/lista.model';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private baseUrl = '/lists'; // Tu controlador usa /lists directamente

  constructor(private http: HttpClient) { }

  /**
   * Obtener todas las listas de reproducción
   */
  getAllPlaylists(): Observable<ListaResponse[]> {
    return this.http.get<ListaResponse[]>(this.baseUrl);
  }

  /**
   * Obtener una lista por nombre
   */
  getPlaylistByName(name: string): Observable<ListaResponse> {
    return this.http.get<ListaResponse>(`${this.baseUrl}/${encodeURIComponent(name)}`);
  }

  /**
   * Crear una nueva lista de reproducción
   */
  createPlaylist(lista: ListaRequest): Observable<ListaResponse> {
    return this.http.post<ListaResponse>(this.baseUrl, lista);
  }

  /**
   * Actualizar una lista existente por nombre
   */
  updatePlaylist(name: string, lista: ListaRequest): Observable<ListaResponse> {
    return this.http.put<ListaResponse>(`${this.baseUrl}/${encodeURIComponent(name)}`, lista);
  }

  /**
   * Eliminar una lista por nombre
   */
  deletePlaylist(name: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${encodeURIComponent(name)}`);
  }
}

