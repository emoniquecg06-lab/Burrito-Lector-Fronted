/**
 * Layout principal utilizado por los lectores.
 * Proporciona navegación y acceso a las funcionalidades
 * disponibles para usuarios lectores.
 */

import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-lector-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './lector-layout.html',
  styleUrl: '../layout.scss',
})
export class LectorLayout {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/burritolector/login');
  }
}
