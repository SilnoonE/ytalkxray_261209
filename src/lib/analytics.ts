// Public showcase stub: measurement ID is injected via environment/HTML in production.
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  try {
    window.gtag('event', eventName, params ?? {});
  } catch {
    // Ignore analytics errors (e.g. adblockers)
  }
}

export function getMessageCountBucket(count: number): string {
  if (count < 500) return '<500';
  if (count < 3000) return '500-3k';
  if (count < 10000) return '3k-10k';
  return '10k+';
}
