/**
 * Utilidades para trabajar con tokens JWT,
 * incluyendo validación y extracción de datos.
 */

import { JwtPayload } from '../models/user.model';

/**
 * Decodifica el payload de un JWT (sin validar la firma, eso ya lo hizo el backend).
 * Sirve para leer id/name/email/role/exp sin instalar ninguna librería extra.
 */
export function decodeJwt(token: string): JwtPayload | null {
  try {
    const base64Payload = token.split('.')[1];
    const normalized = base64Payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(normalized)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(payload: JwtPayload | null): boolean {
  if (!payload?.exp) return true;
  const nowInSeconds = Date.now() / 1000;
  return payload.exp < nowInSeconds;
}
