/**
 * Gestiona la eliminación de libros
 * del catálogo de la plataforma.
 */
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../core/services/book.service';
import { Book } from '../../../core/models/book.model';
import { getPortadaUrl } from '../../../core/utils/image.util';

@Component({
  selector: 'app-libro-eliminar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './libro-eliminar.html',
  styleUrl: './libro-eliminar.scss',
})
export class LibroEliminar {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookService = inject(BookService);

  bookId = Number(this.route.snapshot.paramMap.get('id'));

  book = signal<Book | null>(null);
  loading = signal(true);
  deleting = signal(false);
  errorMsg = signal<string | null>(null);

  constructor() {
    this.bookService.getOne(this.bookId).subscribe({
      next: (book) => {
        this.book.set(book);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudo cargar el libro.');
        this.loading.set(false);
      },
    });
  }

  portadaUrl(): string {
    return getPortadaUrl(this.book()?.portada);
  }

  confirmDelete(): void {
    this.deleting.set(true);
    this.bookService.delete(this.bookId).subscribe({
      next: () => this.router.navigateByUrl('/burritoadministrador/libros'),
      error: () => {
        this.deleting.set(false);
        this.errorMsg.set('No se pudo eliminar el libro.');
      },
    });
  }
}
