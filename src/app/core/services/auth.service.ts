/**
 * Gestiona el proceso de autenticación:
 * login, registro, cierre de sesión,
 * almacenamiento del token y usuario actual.
 */

import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { LoginDto, LoginResponse, RegisterDto } from '../models/auth.model';
import { JwtPayload, User } from '../models/user.model';
import { Role } from '../models/role.enum';
import { decodeJwt, isTokenExpired } from '../utils/jwt.util';

const TOKEN_KEY = 'burrito_lector_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = `${API_BASE_URL}/auth`;

  /** Usuario actualmente logueado (derivado del JWT). null si no hay sesión válida. */
  currentUser = signal<JwtPayload | null>(this.readUserFromStorage());

  isAuthenticated = computed(() => !!this.currentUser());

  private readUserFromStorage(): JwtPayload | null {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const payload = decodeJwt(token);
    if (!payload || isTokenExpired(payload)) {
      localStorage.removeItem(TOKEN_KEY);
      return null;
    }
    return payload;
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(dto: LoginDto): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, dto).pipe(
      tap((res) => {
        localStorage.setItem(TOKEN_KEY, res.token);
        this.currentUser.set(decodeJwt(res.token));
      })
    );
  }

  register(dto: RegisterDto): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, dto);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
  }

  /** A dónde mandar a cada rol justo después de iniciar sesión */
  getHomeRouteForRole(role: Role): string {
    return role === Role.USER ? '/burritolector/galeria' : '/burritoadministrador/dash';
  }
}
