/**
 * Configuración de la API
 * 
 * Configuración para conectar con el microservicio Spring Boot
 */

export const API_CONFIG = {
  // URL base de tu microservicio Spring Boot
  // El proxy redirige /lists a http://localhost:8080/lists
  baseUrl: '/lists',
  
  // Puerto donde corre Spring Boot
  springBootPort: 8080,
  
  // Puerto donde corre Angular (por defecto)
  angularPort: 4200,
  
  // Endpoints de Playlist
  endpoints: {
    getAll: '/lists',
    getByName: (name: string) => `/lists/${encodeURIComponent(name)}`,
    create: '/lists',
    update: (name: string) => `/lists/${encodeURIComponent(name)}`,
    delete: (name: string) => `/lists/${encodeURIComponent(name)}`
  }
};

