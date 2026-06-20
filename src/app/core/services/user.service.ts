/**
 * Gestiona las operaciones relacionadas con usuarios,
 * incluyendo consultas y afinidades entre lectores.
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { User } from '../models/user.model';

export interface UpdateUserDto {
  name?: string;
  email?: string;
  password?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = `${API_BASE_URL}/user`;

  /** Requiere rol ADMIN */
  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  getOne(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  update(id: number, dto: UpdateUserDto): Observable<User> {
    return this.http.patch<User>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /** Requiere rol ADMIN */
  makeAdmin(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/make-admin`, {});
  }

  /** Requiere rol ADMIN */
  makeEditor(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${id}/make-editor`, {});
  }
}
