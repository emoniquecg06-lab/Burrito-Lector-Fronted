/**
 * Servicio encargado de realizar operaciones CRUD
 * sobre los libros disponibles en la plataforma.
 */
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { Book, BookDetail, BookFormValue } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private baseUrl = `${API_BASE_URL}/book`;

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.baseUrl);
  }

  getOne(id: number): Observable<BookDetail> {
    return this.http.get<BookDetail>(`${this.baseUrl}/${id}`);
  }

  create(value: BookFormValue, portada: File | null): Observable<Book> {
    return this.http.post<Book>(this.baseUrl, this.toFormData(value, portada));
  }

  update(id: number, value: BookFormValue, portada: File | null): Observable<Book> {
    return this.http.patch<Book>(`${this.baseUrl}/${id}`, this.toFormData(value, portada));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /** El backend espera multipart/form-data porque incluye el archivo de portada */
  private toFormData(value: BookFormValue, portada: File | null): FormData {
    const formData = new FormData();
    formData.append('title', value.title);
    formData.append('editorial', value.editorial);
    formData.append('authors', value.authors);
    formData.append('genre', value.genre);
    formData.append('synopsis', value.synopsis);
    if (portada) {
      formData.append('portada', portada);
    }
    return formData;
  }
}
