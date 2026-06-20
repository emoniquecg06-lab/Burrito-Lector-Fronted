/**
 * Modelo que representa una reseña realizada
 * por un lector sobre un libro.
 */

export interface Review {
  id: number;
  content: string;
  rating: number;
  user: { id: number; name: string };
  book: { id: number; title: string };
}

export interface CreateReviewDto {
  content: string;
  rating: number;
  bookId: number;
}

export type UpdateReviewDto = Partial<Omit<CreateReviewDto, 'bookId'>>;

/** Fila que regresa GET /review/affinity */
export interface AffinityRow {
  titulo: string;
  lector: string;
  suRating: number;
  miRating: number;
}
