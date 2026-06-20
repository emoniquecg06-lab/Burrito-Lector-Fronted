/**
 * Permite crear y editar libros del catálogo.
 * Utiliza formularios reactivos para la captura de datos.
 */

import { Component, inject, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../core/services/book.service';
import { GENRE_OPTIONS } from '../../../core/models/genre.enum';
import { getPortadaUrl } from '../../../core/utils/image.util';

@Component({
  selector: 'app-libro-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './libro-form.html',
  styleUrl: './libro-form.scss',
})
export class LibroForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookService = inject(BookService);

  genreOptions = GENRE_OPTIONS;

  private idParam = this.route.snapshot.paramMap.get('id');
  isEditMode = this.idParam !== null;
  bookId = this.idParam ? Number(this.idParam) : null;

  loading = signal(this.isEditMode);
  saving = signal(false);
  errorMsg = signal<string | null>(null);

  selectedFile = signal<File | null>(null);
  previewUrl = signal<string | null>(null);
  existingPortadaUrl = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(50)]],
    editorial: ['', [Validators.required, Validators.maxLength(50)]],
    authors: ['', [Validators.required, Validators.maxLength(250)]],
    genre: ['', [Validators.required]],
    synopsis: ['', [Validators.required, Validators.maxLength(5000)]],
  });

  coverToShow = computed(() => this.previewUrl() ?? this.existingPortadaUrl());

  constructor() {
    if (this.isEditMode && this.bookId) {
      this.bookService.getOne(this.bookId).subscribe({
        next: (book) => {
          this.form.patchValue({
            title: book.title,
            editorial: book.editorial,
            authors: book.authors,
            genre: book.genre,
            synopsis: book.synopsis,
          });
          this.existingPortadaUrl.set(getPortadaUrl(book.portada));
          this.loading.set(false);
        },
        error: () => {
          this.errorMsg.set('No se pudo cargar el libro.');
          this.loading.set(false);
        },
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedFile.set(file);
    this.previewUrl.set(file ? URL.createObjectURL(file) : null);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (!this.isEditMode && !this.selectedFile()) {
      this.errorMsg.set('Selecciona una portada para el libro.');
      return;
    }

    this.saving.set(true);
    this.errorMsg.set(null);
    const value = this.form.getRawValue();

    const request = this.isEditMode && this.bookId
      ? this.bookService.update(this.bookId, value, this.selectedFile())
      : this.bookService.create(value, this.selectedFile());

    request.subscribe({
      next: () => this.router.navigateByUrl('/burritoadministrador/libros'),
      error: () => {
        this.saving.set(false);
        this.errorMsg.set('No se pudo guardar el libro. Revisa los datos e intenta de nuevo.');
      },
    });
  }
}
