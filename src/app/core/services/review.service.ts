/**
 * Gestiona las reseñas y calificaciones
 * realizadas por los lectores.
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { AffinityRow, CreateReviewDto, Review, UpdateReviewDto } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private http = inject(HttpClient);
  private baseUrl = `${API_BASE_URL}/review`;

  getAll(): Observable<Review[]> {
    return this.http.get<Review[]>(this.baseUrl);
  }

  getOne(id: number): Observable<Review> {
    return this.http.get<Review>(`${this.baseUrl}/${id}`);
  }

  /** Solo usuarios con rol USER pueden crear reseñas */
  create(dto: CreateReviewDto): Observable<Review> {
    return this.http.post<Review>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateReviewDto): Observable<Review> {
    return this.http.patch<Review>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /** Lectores con calificaciones afines a las mías (diferencia de rating <= 1 en libros que ambos calificamos) */
  getAffinity(): Observable<AffinityRow[]> {
    return this.http.get<AffinityRow[]>(`${this.baseUrl}/affinity`);
  }
}
