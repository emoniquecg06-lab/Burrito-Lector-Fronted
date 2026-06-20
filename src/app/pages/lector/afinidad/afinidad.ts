/**
 * Muestra los usuarios con mayor afinidad lectora
 * según las calificaciones realizadas a los libros.
 */

import { Component, inject, signal } from '@angular/core';
import { ReviewService } from '../../../core/services/review.service';
import { AffinityRow } from '../../../core/models/review.model';

@Component({
  selector: 'app-afinidad',
  standalone: true,
  imports: [],
  templateUrl: './afinidad.html',
  styleUrl: './afinidad.scss',
})
export class Afinidad {
  private reviewService = inject(ReviewService);

  rows = signal<AffinityRow[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  constructor() {
    this.reviewService.getAffinity().subscribe({
      next: (rows) => {
        this.rows.set(rows);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudo calcular tu afinidad con otros lectores.');
        this.loading.set(false);
      },
    });
  }
}
