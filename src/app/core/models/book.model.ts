/**
 * Modelo que representa la información de un libro
 * dentro de la plataforma Burrito Lector.
 */

import { Genre } from './genre.enum';

export interface Book {
  id: number;
  title: string;
  editorial: string;
  authors: string;
  genre: Genre;
  synopsis: string;
  portada?: string | null;
}

/** Lo que regresa GET /book/:id: el libro + mi propia reseña (si soy USER y ya califiqué) */
export interface BookDetail extends Book {
  myReview: { id: number; content: string; rating: number } | null;
}

export interface BookFormValue {
  title: string;
  editorial: string;
  authors: string;
  genre: string;
  synopsis: string;
}
