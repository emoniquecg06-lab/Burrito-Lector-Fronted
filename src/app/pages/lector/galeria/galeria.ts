/**
 * Muestra el catálogo de libros
 * disponibles para consulta.
 */

import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../core/services/book.service';
import { Book } from '../../../core/models/book.model';
import { getPortadaUrl } from '../../../core/utils/image.util';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.scss',
})
export class Galeria {
  private bookService = inject(BookService);

  books = signal<Book[]>([]);
  loading = signal(true);
  errorMsg = signal<string | null>(null);
  search = signal('');

  filteredBooks = computed(() => {
    const term = this.search().trim().toLowerCase();
    if (!term) return this.books();
    return this.books().filter(
      (b) => b.title.toLowerCase().includes(term) || b.authors.toLowerCase().includes(term)
    );
  });

  constructor() {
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
