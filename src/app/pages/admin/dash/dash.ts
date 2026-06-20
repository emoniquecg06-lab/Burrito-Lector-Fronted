/**
 * Componente principal del panel administrativo.
 * Muestra información general y estadísticas.
 */
import { Component, inject, signal } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardStats } from '../../../core/models/auth.model';

@Component({
  selector: 'app-dash',
  standalone: true,
  imports: [],
  templateUrl: './dash.html',
  styleUrl: './dash.scss',
})
export class Dash {
  private dashboardService = inject(DashboardService);

  stats = signal<DashboardStats | null>(null);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  constructor() {
    this.dashboardService.get().subscribe({
      next: (stats) => {
        this.stats.set(stats);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudieron cargar las estadísticas.');
        this.loading.set(false);
      },
    });
  }
}
