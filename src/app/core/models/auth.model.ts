/**
 * Define la estructura de los datos relacionados
 * con la autenticación y el usuario autenticado.
 */

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface DashboardStats {
  totalLibros: number;
  totalLectores: number;
  promedioRating: number;
}
