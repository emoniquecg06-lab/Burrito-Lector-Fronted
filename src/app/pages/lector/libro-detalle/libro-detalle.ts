/**
 * Presenta la información detallada de un libro,
 * incluyendo reseñas y calificaciones.
 */

import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../core/services/book.service';
import { ReviewService } from '../../../core/services/review.service';
import { AuthService } from '../../../core/services/auth.service';
import { BookDetail } from '../../../core/models/book.model';
import { Review } from '../../../core/models/review.model';
import { Role } from '../../../core/models/role.enum';
import { getPortadaUrl } from '../../../core/utils/image.util';
import { StarRating } from '../../../shared/components/star-rating/star-rating';

@Component({
  selector: 'app-libro-detalle',
  standalone: true,
  imports: [RouterLink, FormsModule, StarRating],
  templateUrl: './libro-detalle.html',
  styleUrl: './libro-detalle.scss',
})
export class LibroDetalle {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  private reviewService = inject(ReviewService);
  private authService = inject(AuthService);

  bookId = Number(this.route.snapshot.paramMap.get('id'));

  book = signal<BookDetail | null>(null);
  otherReviews = signal<Review[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  isReader = computed(() => this.authService.currentUser()?.role === Role.USER);

  myRating = signal(0);
  myContent = signal('');
  savingReview = signal(false);
  reviewMsg = signal<string | null>(null);

  portadaUrl = computed(() => getPortadaUrl(this.book()?.portada));

  constructor() {
    this.bookService.getOne(this.bookId).subscribe({
      next: (book) => {
        this.book.set(book);
        if (book.myReview) {
          this.myRating.set(book.myReview.rating);
          this.myContent.set(book.myReview.content);
        }
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudo cargar el libro.');
        this.loading.set(false);
      },
    });

    this.reviewService.getAll().subscribe({
      next: (reviews) => {
        const userId = this.authService.currentUser()?.id;
        this.otherReviews.set(
          reviews.filter((r) => r.book.id === this.bookId && r.user.id !== userId)
        );
      },
    });
  }

  saveReview(): void {
    if (this.myRating() === 0) {
      this.reviewMsg.set('Selecciona al menos una estrella.');
      return;
    }

    this.savingReview.set(true);
    this.reviewMsg.set(null);
    const existingId = this.book()?.myReview?.id;

    const request = existingId
      ? this.reviewService.update(existingId, { content: this.myContent(), rating: this.myRating() })
      : this.reviewService.create({ content: this.myContent(), rating: this.myRating(), bookId: this.bookId });

    request.subscribe({
      next: (review) => {
        this.book.update((b) => (b ? { ...b, myReview: review } : b));
        this.savingReview.set(false);
        this.reviewMsg.set('¡Reseña guardada!');
      },
      error: () => {
        this.savingReview.set(false);
        this.reviewMsg.set('No se pudo guardar tu reseña.');
      },
    });
  }

  deleteReview(): void {
    const existingId = this.book()?.myReview?.id;
    if (!existingId) return;

    this.reviewService.delete(existingId).subscribe({
      next: () => {
        this.book.update((b) => (b ? { ...b, myReview: null } : b));
        this.myRating.set(0);
        this.myContent.set('');
        this.reviewMsg.set('Reseña eliminada.');
      },
    });
  }
}
