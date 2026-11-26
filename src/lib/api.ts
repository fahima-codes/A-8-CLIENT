export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? '')
  .trim()
  .replace(/\/+$/, '');

/**
 * Builds a backend API URL without double slashes even if NEXT_PUBLIC_API_URL
 * includes a trailing slash (which causes CORS-less 308 redirects on Vercel).
 */
export function buildApiUrl(
  path: string,
  fallback = 'http://localhost:5000',
): string {
  const base = API_BASE_URL || fallback.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
