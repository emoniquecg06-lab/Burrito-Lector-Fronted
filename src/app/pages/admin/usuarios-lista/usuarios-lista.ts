/**
 * Permite visualizar los usuarios
 * registrados en la plataforma.
 */

import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';
import { Role } from '../../../core/models/role.enum';

@Component({
  selector: 'app-usuarios-lista',
  standalone: true,
  imports: [],
  templateUrl: './usuarios-lista.html',
  styleUrl: './usuarios-lista.scss',
})
export class UsuariosLista {
  private userService = inject(UserService);
  private authService = inject(AuthService);

  Role = Role; // para usarlo en el template

  myId = this.authService.currentUser()?.id;

  users = signal<User[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  /** id del usuario sobre el que hay una acción en curso (para desactivar solo sus botones) */
  busyId = signal<number | null>(null);

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMsg.set(null);
    this.userService.getAll().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMsg.set(
          err.status === 403
            ? 'Solo el rol Admin puede ver la lista de usuarios.'
            : 'No se pudieron cargar los usuarios.'
        );
        this.loading.set(false);
      },
    });
  }

  makeEditor(user: User): void {
    if (!confirm(`¿Convertir a "${user.name}" en Editor?`)) return;
    this.busyId.set(user.id);
    this.userService.makeEditor(user.id).subscribe({
      next: () => this.applyRoleLocally(user.id, Role.EDITOR),
      error: () => {
        this.errorMsg.set('No se pudo cambiar el rol.');
        this.busyId.set(null);
      },
    });
  }

  makeAdmin(user: User): void {
    if (!confirm(`¿Convertir a "${user.name}" en Admin? Tendrá todos los permisos.`)) return;
    this.busyId.set(user.id);
    this.userService.makeAdmin(user.id).subscribe({
      next: () => this.applyRoleLocally(user.id, Role.ADMIN),
      error: () => {
        this.errorMsg.set('No se pudo cambiar el rol.');
        this.busyId.set(null);
      },
    });
  }

  deleteUser(user: User): void {
    if (!confirm(`¿Eliminar la cuenta de "${user.name}"? Esta acción no se puede deshacer.`)) return;
    this.busyId.set(user.id);
    this.userService.delete(user.id).subscribe({
      next: () => {
        this.users.update((list) => list.filter((u) => u.id !== user.id));
        this.busyId.set(null);
      },
      error: () => {
        this.errorMsg.set('No se pudo eliminar al usuario.');
        this.busyId.set(null);
      },
    });
  }

  private applyRoleLocally(id: number, role: Role): void {
    this.users.update((list) => list.map((u) => (u.id === id ? { ...u, role } : u)));
    this.busyId.set(null);
  }
}
