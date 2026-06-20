/**
 * Componente reutilizable que permite
 * visualizar y seleccionar calificaciones
 * mediante estrellas.
 */

import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss',
})
export class StarRating {
  /** Calificación actual (0 a 5, admite decimales para solo-lectura) */
  rating = input<number>(0);
  /** Si es false, las estrellas son solo decorativas (no clicleables) */
  interactive = input<boolean>(false);
  size = input<'sm' | 'md' | 'lg'>('md');

  ratingChange = output<number>();

  hovered = 0;

  readonly stars = [1, 2, 3, 4, 5];

  isFilled(star: number): boolean {
    const value = this.hovered || this.rating();
    return star <= Math.round(value);
  }

  onClick(star: number): void {
    if (!this.interactive()) return;
    this.ratingChange.emit(star);
  }

  onHover(star: number): void {
    if (!this.interactive()) return;
    this.hovered = star;
  }

  onLeave(): void {
    this.hovered = 0;
  }
}
