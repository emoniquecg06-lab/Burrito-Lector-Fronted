/**
 * Define todas las rutas de navegación
 * de la aplicación y sus protecciones.
 */

import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { Role } from './core/models/role.enum';

export const routes: Routes = [
  { path: '', redirectTo: 'burritolector/login', pathMatch: 'full' },

  //  Burrito Lector (lectores) 
  {
    path: 'burritolector/login',
    loadComponent: () => import('./pages/auth/login-lector/login-lector').then((m) => m.LoginLector),
  },
  {
    path: 'burritolector/registro',
    loadComponent: () => import('./pages/auth/registro/registro').then((m) => m.Registro),
  },
  {
    path: 'burritolector',
    loadComponent: () => import('./layout/lector-layout/lector-layout').then((m) => m.LectorLayout),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'galeria', pathMatch: 'full' },
      { path: 'galeria', loadComponent: () => import('./pages/lector/galeria/galeria').then((m) => m.Galeria) },
      {
        path: 'galeria/:id',
        loadComponent: () => import('./pages/lector/libro-detalle/libro-detalle').then((m) => m.LibroDetalle),
      },
      { path: 'afinidad', loadComponent: () => import('./pages/lector/afinidad/afinidad').then((m) => m.Afinidad) },
    ],
  },

  //  Burrito administrador (editor / admin) 
  {
    path: 'burritoadministrador/login',
    loadComponent: () => import('./pages/auth/login-admin/login-admin').then((m) => m.LoginAdmin),
  },
  {
    path: 'burritoadministrador',
    loadComponent: () => import('./layout/admin-layout/admin-layout').then((m) => m.AdminLayout),
    canActivate: [authGuard, roleGuard],
    data: { roles: [Role.ADMIN, Role.EDITOR] },
    children: [
      { path: '', redirectTo: 'dash', pathMatch: 'full' },
      { path: 'dash', loadComponent: () => import('./pages/admin/dash/dash').then((m) => m.Dash) },
      {
        path: 'libros',
        loadComponent: () => import('./pages/admin/libros-lista/libros-lista').then((m) => m.LibrosLista),
      },
      {
        path: 'libros/agregar',
        loadComponent: () => import('./pages/admin/libro-form/libro-form').then((m) => m.LibroForm),
      },
      {
        path: 'libros/editar/:id',
        loadComponent: () => import('./pages/admin/libro-form/libro-form').then((m) => m.LibroForm),
      },
      {
        path: 'libros/eliminar/:id',
        loadComponent: () => import('./pages/admin/libro-eliminar/libro-eliminar').then((m) => m.LibroEliminar),
      },
      {
        path: 'usuarios',
        loadComponent: () => import('./pages/admin/usuarios-lista/usuarios-lista').then((m) => m.UsuariosLista),
        canActivate: [roleGuard],
        data: { roles: [Role.ADMIN] },
      },
    ],
  },

  { path: '**', redirectTo: 'burritolector/login' },
];
