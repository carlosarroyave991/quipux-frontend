# 🔌 Configuración de Puertos y Conexión

## 📍 Puertos del Proyecto

### Angular (Frontend)
- **Puerto**: `4200` (por defecto)
- **URL**: `http://localhost:4200`
- **Comando**: `npm start`

### Spring Boot (Backend)
- **Puerto**: `8080` (configurado en tu microservicio)
- **URL**: `http://localhost:8080`
- **Endpoint base**: `/lists`

## 🔗 Cómo Funciona la Conexión

### Proxy de Desarrollo

El archivo `proxy.conf.json` está configurado para redirigir automáticamente las peticiones:

```
Angular (localhost:4200) → Proxy → Spring Boot (localhost:8080)
```

**Configuración actual:**
```json
{
  "/lists": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

### Flujo de Peticiones

1. **Angular hace petición**: `GET /lists`
2. **Proxy intercepta**: Detecta que la ruta comienza con `/lists`
3. **Proxy redirige**: `http://localhost:8080/lists`
4. **Spring Boot responde**: Devuelve los datos
5. **Proxy devuelve**: La respuesta a Angular

## ✅ Endpoints Disponibles

Todos estos endpoints están implementados y listos para usar:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/lists` | Obtener todas las listas |
| `GET` | `/lists/{name}` | Obtener lista por nombre |
| `POST` | `/lists` | Crear nueva lista |
| `PUT` | `/lists/{name}` | Actualizar lista existente |
| `DELETE` | `/lists/{name}` | Eliminar lista |

## 🚀 Cómo Iniciar el Proyecto

### 1. Iniciar Spring Boot
```bash
# En tu proyecto Spring Boot
mvn spring-boot:run
# O
./mvnw spring-boot:run
```

Asegúrate de que esté corriendo en `http://localhost:8080`

### 2. Iniciar Angular
```bash
# En este proyecto Angular
npm install  # Solo la primera vez
npm start
```

Angular se iniciará en `http://localhost:4200`

### 3. Verificar Conexión

1. Abre `http://localhost:4200` en tu navegador
2. Ve a la sección "Listas"
3. Si ves las listas o un mensaje de "No hay listas", la conexión funciona ✅
4. Si ves un error de conexión, verifica que Spring Boot esté corriendo

## ⚙️ Cambiar el Puerto de Spring Boot

Si tu Spring Boot corre en otro puerto (ej: 8081), edita `proxy.conf.json`:

```json
{
  "/lists": {
    "target": "http://localhost:8081",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

## ⚙️ Cambiar el Puerto de Angular

Si quieres cambiar el puerto de Angular (ej: 4201), edita `package.json`:

```json
{
  "scripts": {
    "start": "ng serve --port 4201"
  }
}
```

O ejecuta directamente:
```bash
ng serve --port 4201
```

## 🔍 Verificar que Todo Funciona

1. ✅ Spring Boot corriendo en `http://localhost:8080`
2. ✅ Angular corriendo en `http://localhost:4200`
3. ✅ Proxy configurado correctamente
4. ✅ Sin errores de CORS (el proxy los evita)

## 📝 Notas Importantes

- El proxy **solo funciona en desarrollo** (`ng serve`)
- Para producción, necesitarás configurar CORS en Spring Boot
- Si cambias el puerto de Spring Boot, actualiza `proxy.conf.json`
- El proxy redirige automáticamente, no necesitas cambiar código

