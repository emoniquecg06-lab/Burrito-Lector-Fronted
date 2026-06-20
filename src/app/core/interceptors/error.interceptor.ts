/**
 * Interceptor encargado de capturar errores
 * provenientes de la API y mostrar mensajes
 * amigables al usuario.
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 401) {
        const wasAdmin = router.url.startsWith('/burritoadministrador');
        authService.logout();
        router.navigate([wasAdmin ? '/burritoadministrador/login' : '/burritolector/login']);
      }
      return throwError(() => error);
    })
  );
};
