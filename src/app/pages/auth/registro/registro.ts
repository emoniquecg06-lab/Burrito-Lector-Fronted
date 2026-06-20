/**
 * Permite registrar nuevos lectores
 * dentro de la plataforma.
 */

import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: '../auth-page.scss',
})
export class Registro {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  errorMsg = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set(null);

    this.authService.register(this.form.getRawValue()).subscribe({
      next: () => {
        // El registro siempre crea un usuario con rol USER; lo mandamos directo a iniciar sesión
        this.router.navigateByUrl('/burritolector/login');
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.status === 409
          ? 'Ese correo ya está registrado.'
          : 'No se pudo crear la cuenta. Revisa los datos e intenta de nuevo.');
      },
    });
  }
}
