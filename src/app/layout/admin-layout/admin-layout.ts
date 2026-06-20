/**
 * Layout principal utilizado por los administradores.
 * Incluye menú lateral, navegación y área de contenido.
 */

import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Role } from '../../core/models/role.enum';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: '../layout.scss',
})
export class AdminLayout {
  private authService = inject(AuthService);
  private router = inject(Router);

  Role = Role;
  currentUser = this.authService.currentUser;

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/burritoadministrador/login');
  }
}
