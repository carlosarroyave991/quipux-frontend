# 🎵 Quipux - Gestor de Playlists

Proyecto Angular conectado con microservicio Spring Boot para gestión de listas de reproducción (playlists).

## ✨ Características

- ✅ **Gestión completa de Playlists**: Crear, editar, listar y eliminar listas de reproducción
- ✅ **Formularios reactivos** con validaciones que coinciden con tu backend
- ✅ **Modelos TypeScript** mapeados desde tus entidades Spring Boot
- ✅ **Servicio específico** para comunicación con tu API
- ✅ **Proxy configurado** para desarrollo (evita problemas de CORS)
- ✅ **Interfaz moderna y responsive**
- ✅ **Formulario genérico** para probar cualquier endpoint de tu API

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

## Configuración

### Proxy para Spring Boot

El archivo `proxy.conf.json` está configurado para redirigir las peticiones a `/lists` hacia `http://localhost:8080`. 

Si tu microservicio Spring Boot corre en otro puerto, edita el archivo `proxy.conf.json`:

```json
{
  "/lists": {
    "target": "http://localhost:TU_PUERTO",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

### Configurar el puerto del servidor de desarrollo

Para usar el proxy, inicia el servidor con:

```bash
ng serve --proxy-config proxy.conf.json
```

O modifica `angular.json` para incluir el proxy por defecto en la configuración de desarrollo.

## 🚀 Uso

1. **Instala las dependencias:**
```bash
npm install
```

2. **Asegúrate de que tu microservicio Spring Boot esté corriendo en `http://localhost:8080`**

3. **Inicia el servidor de desarrollo:**
```bash
npm start
```

4. **Abre tu navegador en `http://localhost:4200`**

5. **Navega por la aplicación:**
   - **Listas**: Ver todas tus playlists
   - **Nueva Lista**: Crear una nueva playlist con canciones
   - **Editar**: Hacer clic en "Editar" en cualquier playlist
   - **Formulario Genérico**: Para probar otros endpoints de tu API

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── playlist-form/          # Formulario para crear/editar playlists
│   │   ├── playlist-list/          # Lista de todas las playlists
│   │   └── formulario/             # Formulario genérico para probar APIs
│   ├── models/
│   │   ├── cancion.model.ts        # Modelo de Canción
│   │   └── lista.model.ts          # Modelo de Lista
│   ├── services/
│   │   ├── api.service.ts          # Servicio genérico HTTP
│   │   └── playlist.service.ts     # Servicio específico para playlists
│   ├── app.component.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```

## 🔌 Endpoints de la API

Tu controlador Spring Boot expone los siguientes endpoints:

- `GET /lists` - Obtener todas las listas
- `GET /lists/{name}` - Obtener lista por nombre
- `POST /lists` - Crear nueva lista
- `PUT /lists/{name}` - Actualizar lista existente
- `DELETE /lists/{name}` - Eliminar lista

## 📝 Modelos

### Lista (ListaEntity)
- `id`: number (opcional)
- `nombre`: string (requerido)
- `description`: string (requerido)
- `canciones`: Cancion[] (opcional)

### Canción (CancionEntity)
- `id`: number (opcional)
- `titulo`: string (requerido)
- `artista`: string (requerido)
- `album`: string (opcional)
- `anno`: Date | string (opcional)
- `genero`: string (opcional)

## ⚠️ Notas Importantes

- El proxy solo funciona en desarrollo. Para producción, configura CORS en tu backend Spring Boot.
- Asegúrate de que tu microservicio Spring Boot tenga configurado CORS o use el proxy durante desarrollo.
- El proxy está configurado para redirigir `/lists` a `http://localhost:8080/lists`

