/** Resolve product image URLs from the Nest API (relative paths need API origin). */
export function resolveMediaUrl(imageUrl: string): string {
  if (!imageUrl) return '';
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  const base = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';
  return `${base.replace(/\/$/, '')}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
}
