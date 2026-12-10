export const SITE_URL = 'https://ytalkxray.kr';
export const SITE_OG_IMAGE = 'https://ytalkxray.kr/og-image.png';

declare global {
  interface Window {
    Kakao?: {
      init: (key: string) => void;
      isInitialized: () => boolean;
      Share: {
        sendDefault: (settings: Record<string, unknown>) => void;
      };
    };
  }
}

export interface KakaoFeedPayload {
  title: string;
  description: string;
  buttonTitle?: string;
  url?: string;
  imageUrl?: string;
}

export type KakaoShareOutcome = 'kakao' | 'native' | 'copied' | 'cancelled';

const KAKAO_JS_KEY = (import.meta.env.VITE_KAKAO_JS_KEY || '').trim();

export function hasKakaoJsKey(): boolean {
  return KAKAO_JS_KEY.length > 0;
}

export function ensureKakaoInitialized(): boolean {
  if (!KAKAO_JS_KEY || typeof window === 'undefined' || !window.Kakao) {
    return false;
  }
  try {
    if (!window.Kakao.isInitialized()) {
      window.Kakao.init(KAKAO_JS_KEY);
    }
    return window.Kakao.isInitialized();
  } catch {
    return false;
  }
}

export async function shareViaKakaoOrFallback(
  payload: KakaoFeedPayload
): Promise<KakaoShareOutcome> {
  const targetUrl = payload.url || SITE_URL;
  const imageUrl = payload.imageUrl || SITE_OG_IMAGE;

  if (ensureKakaoInitialized() && window.Kakao?.Share) {
    try {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: payload.title,
          description: payload.description,
          imageUrl,
          imageWidth: 1200,
          imageHeight: 630,
          link: {
            mobileWebUrl: targetUrl,
            webUrl: targetUrl,
          },
        },
        buttons: [
          {
            title: payload.buttonTitle || '나도 1초 만에 분석해보기',
            link: {
              mobileWebUrl: targetUrl,
              webUrl: targetUrl,
            },
          },
        ],
      });
      return 'kakao';
    } catch {
      // Fall through to native share / clipboard
    }
  }

  const fallbackText = `${payload.title}\n${payload.description}\n${targetUrl}`;
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: `${payload.description}\n`,
        url: targetUrl,
      });
      return 'native';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(fallbackText);
    return 'copied';
  }

  const ta = document.createElement('textarea');
  ta.value = fallbackText;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  return 'copied';
}
