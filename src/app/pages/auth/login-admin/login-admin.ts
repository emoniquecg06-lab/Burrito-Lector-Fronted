/**
 * Gestiona el inicio de sesión
 * para usuarios administradores.
 */

import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../core/models/role.enum';

@Component({
  selector: 'app-login-admin',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-admin.html',
  styleUrl: '../auth-page.scss',
})
export class LoginAdmin {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  errorMsg = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    this.authService.login(this.form.getRawValue()).subscribe({
      next: () => {
        const user = this.authService.currentUser();
        if (user?.role === Role.USER) {
          this.errorMsg.set('Esta cuenta es de lector, no tiene acceso al panel administrativo.');
          this.loading.set(false);
          this.authService.logout();
          return;
        }
        this.router.navigateByUrl(this.authService.getHomeRouteForRole(user!.role));
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.status === 404 || err.status === 401
          ? 'Correo o clave incorrectos.'
          : 'No se pudo iniciar sesión. Intenta de nuevo.');
      },
    });
  }
}
