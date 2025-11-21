/**
 * Modelo de Lista de Reproducción
 * Corresponde a ListaEntity en Spring Boot
 */
import { Cancion } from './cancion.model';

export interface Lista {
  id?: number;
  nombre: string;
  description: string;
  canciones?: Cancion[];
}

/**
 * Request DTO para crear/actualizar una lista
 * Corresponde a ListaRequest en Spring Boot
 */
export interface ListaRequest {
  nombre: string;
  description: string;
  canciones?: Cancion[];
}

/**
 * Response DTO de una lista
 * Corresponde a ListaResponse en Spring Boot
 */
export interface ListaResponse {
  id?: number;
  nombre: string;
  description: string;
  canciones?: Cancion[];
}

