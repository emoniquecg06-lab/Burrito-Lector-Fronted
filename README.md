# Burrito Lector — Frontend (Angular 21)

Frontend del proyecto final, construido en Angular 21 (standalone components, Signals, Reactive Forms,
Guards e Interceptores funcionales) y conectado a la API ya desplegada en Render:
`https://burrito-lector-api.onrender.com`

> DashCode (la plantilla que nos asignaron) no tiene versión Angular, así que este proyecto se construyó
> desde cero replicando los mockups del documento de instrucciones, con una línea visual (colores, tipografía
> Inter, tarjetas con sombra suave) inspirada en el estilo de DashCode pero sin depender de su jQuery.

## Cómo correrlo en local

```bash
npm install
npm start
```

Se abre en `http://localhost:4200`. La API que consume está fija en
`src/app/core/constants/api.constants.ts` (`API_BASE_URL`); cámbiala ahí si necesitas pegarle a otro entorno.

## Build de producción

```bash
npm run build
```

El resultado queda en `dist/burrito-lector-frontend/browser`.

## Desplegar en Vercel

1. Sube este proyecto a su propio repo de GitHub (o agrégalo como carpeta `frontend/` dentro del repo del equipo).
2. En Vercel: "Add New Project" → importa el repo. Vercel detecta Angular automáticamente.
3. Ya incluye `vercel.json` con el `outputDirectory` correcto y el *rewrite* a `index.html` para que las rutas
   internas (`/burritolector/galeria/3`, etc.) no den 404 al refrescar la página.

## Estructura

```
src/app/
  core/            servicios HTTP, modelos, guards, interceptores, utilidades
  layout/          shells con sidebar/topbar para cada sección (lector / administrador)
  pages/
    auth/          login lector, login admin, registro
    lector/        galería, detalle de libro, afinidad
    admin/         dashboard, lista de libros, alta/edición de libro, confirmación de borrado
  shared/          componentes reutilizables (estrellas de calificación)
```

## Rutas

| Ruta | Quién entra | Página |
|---|---|---|
| `/burritolector/login` | pública | Login de lector |
| `/burritolector/registro` | pública | Registro (siempre crea rol USER) |
| `/burritolector/galeria` | cualquier sesión activa | Galería de libros |
| `/burritolector/galeria/:id` | cualquier sesión activa | Detalle + calificar (solo rol USER puede calificar) |
| `/burritolector/afinidad` | cualquier sesión activa | Lectores afines |
| `/burritoadministrador/login` | pública | Login de administrador |
| `/burritoadministrador/dash` | ADMIN o EDITOR | Estadísticas |
| `/burritoadministrador/libros` | ADMIN o EDITOR | CRUD de libros |
| `/burritoadministrador/libros/agregar` | ADMIN o EDITOR | Alta de libro |
| `/burritoadministrador/libros/editar/:id` | ADMIN o EDITOR | Edición de libro |
| `/burritoadministrador/libros/eliminar/:id` | ADMIN o EDITOR | Confirmación de borrado |
| `/burritoadministrador/usuarios` | solo ADMIN | Gestión de usuarios: asciende a Editor/Admin y elimina cuentas |

El link "Usuarios" en el sidebar de administrador solo aparece si el rol logueado es ADMIN; si un EDITOR entra
directo a la URL, el guard lo regresa a `/burritoadministrador/dash`.

## Pendientes que tú decides

- No se implementó edición del perfil propio (`PATCH /user/:id`) ni la vista de "ver mis datos" — el servicio
  ya está listo (`UserService.update`) si lo necesitas.
