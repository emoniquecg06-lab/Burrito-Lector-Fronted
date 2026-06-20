/**
 * Enumeración de géneros literarios permitidos
 * dentro del catálogo de libros.
 */

export enum Genre {
  TERROR = 'Terror',
  CIENCIA_FICCION = 'Ciencia ficción',
  DRAMA = 'Drama',
  FANTASIA = 'Fantasía',
  ROMANCE = 'Romance',
  BIOGRAFIA = 'Biografía',
  DISTOPIA = 'Distopia',
  DESARROLLO_PERSONAL = 'Desarrollo personal',
  OTRO = 'Otro',
}

export const GENRE_OPTIONS: Genre[] = Object.values(Genre);
