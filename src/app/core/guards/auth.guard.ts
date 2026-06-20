/**
 * Guard encargado de verificar que el usuario
 * esté autenticado antes de acceder a una ruta protegida.
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  const isAdminArea = state.url.startsWith('/burritoadministrador');
  return router.createUrlTree([isAdminArea ? '/burritoadministrador/login' : '/burritolector/login']);
};
