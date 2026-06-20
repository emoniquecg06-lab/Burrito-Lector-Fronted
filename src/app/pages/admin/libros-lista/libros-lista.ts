/**
 * Muestra el listado completo de libros
 * disponibles para administración.
 */

import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../core/services/book.service';
import { Book } from '../../../core/models/book.model';
import { getPortadaUrl } from '../../../core/utils/image.util';

@Component({
  selector: 'app-libros-lista',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './libros-lista.html',
  styleUrl: './libros-lista.scss',
})
export class LibrosLista {
  private bookService = inject(BookService);

  books = signal<Book[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.bookService.getAll().subscribe({
      next: (books) => {
        this.books.set(books);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudieron cargar los libros.');
        this.loading.set(false);
      },
    });
  }

  portadaUrl(book: Book): string {
    return getPortadaUrl(book.portada);
  }
}
