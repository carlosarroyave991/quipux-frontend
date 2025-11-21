# Modelos de la API

En esta carpeta deberás crear interfaces TypeScript que correspondan a tus modelos/DTOs de Spring Boot.

## Ejemplo:

Si tu Spring Boot tiene un modelo `Usuario`:

```java
// Spring Boot
public class Usuario {
    private Long id;
    private String nombre;
    private String email;
    // ...
}
```

Crea aquí `usuario.model.ts`:

```typescript
// Angular
export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
}
```

