/**
 * Obtiene información estadística utilizada
 * en el panel administrativo.
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { DashboardStats } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http = inject(HttpClient);
  private baseUrl = `${API_BASE_URL}/dashboard`;

  /** Requiere rol ADMIN o EDITOR */
  get(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(this.baseUrl);
  }
}
