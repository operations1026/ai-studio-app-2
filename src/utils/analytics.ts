export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params ?? {});
}

export function trackWhatsAppClick(params?: AnalyticsParams): void {
  trackEvent('whatsapp_click', params);
}

export function trackCallClick(params?: AnalyticsParams): void {
  trackEvent('call_click', params);
}

export function trackGenerateLead(params?: AnalyticsParams): void {
  trackEvent('generate_lead', params);
}
