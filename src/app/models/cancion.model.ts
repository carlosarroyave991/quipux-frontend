/**
 * Modelo de Canción
 * Corresponde a CancionEntity en Spring Boot
 */
export interface Cancion {
  id?: number;
  titulo: string;
  artista: string;
  album: string;
  anno: Date | string;
  genero: string;
}

