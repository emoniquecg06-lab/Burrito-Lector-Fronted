/**
 * Guard encargado de validar el rol del usuario
 * (Administrador o Lector) para restringir
 * el acceso a determinadas funcionalidades.
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/role.enum';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles'] as Role[] | undefined;
  const user = authService.currentUser();

  if (!user) {
    const isAdminArea = state.url.startsWith('/burritoadministrador');
    return router.createUrlTree([isAdminArea ? '/burritoadministrador/login' : '/burritolector/login']);
  }

  if (!allowedRoles || allowedRoles.includes(user.role)) {
    return true;
  }

  // Logueado pero sin el rol necesario: lo mandamos a un área que sí le corresponda
  const fallback = user.role === Role.USER ? '/burritolector/galeria' : '/burritoadministrador/dash';
  return router.createUrlTree([fallback]);
};
