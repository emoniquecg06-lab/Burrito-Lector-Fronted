/**
 * Modelo que define la estructura de los usuarios
 * registrados en la plataforma.
 */
import { Role } from './role.enum';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

/** Lo que viene decodificado dentro del JWT (ver auth.service.ts del backend) */
export interface JwtPayload {
  id: number;
  name: string;
  email: string;
  role: Role;
  iat?: number;
  exp?: number;
}
