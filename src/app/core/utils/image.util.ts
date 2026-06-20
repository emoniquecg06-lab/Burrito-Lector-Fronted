/**
 * Funciones auxiliares para procesar y construir
 * rutas de imágenes utilizadas por la aplicación.
 */

import { API_BASE_URL } from '../constants/api.constants';

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
    <rect width="240" height="320" fill="#eef0f7"/>
    <path d="M70 200 L110 150 L140 180 L170 130" stroke="#c7cce0" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="160" cy="110" r="14" fill="#c7cce0"/>
  </svg>
`);

/** Convierte el path relativo que guarda la API (ej. "uploads/portadas/x.jpg") en una URL absoluta */
export function getPortadaUrl(portada?: string | null): string {
  if (!portada) return PLACEHOLDER;
  if (portada.startsWith('http')) return portada;
  const cleanPath = portada.replace(/^\/+/, '');
  return `${API_BASE_URL}/${cleanPath}`;
}
