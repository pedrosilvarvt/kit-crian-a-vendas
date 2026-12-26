declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export const META_PIXEL_ID = '2080118766236693';

const PRODUCT_EVENT_PARAMS = {
  content_name: 'Kit de Caligrafia — 350 Atividades',
  content_type: 'product',
  value: 15.0,
  currency: 'BRL',
} as const;

export function trackViewContent(): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'ViewContent', PRODUCT_EVENT_PARAMS);
  }
}

export function trackAddToCart(): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'AddToCart', PRODUCT_EVENT_PARAMS);
  }
}
