import type { ExportFormat, Language } from '../types/chat';

export function detectInitialLang(): Language {
  if (typeof window === 'undefined') return 'ko';
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'en' || qLang === 'ko') return qLang;
  } catch {
    // ignore URL parse errors
  }
  try {
    const saved = localStorage.getItem('talkxray-lang');
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  // Keep Korean ('ko') as default on root URL so Korean crawlers (Googlebot en-US)
  // always index Korean keywords ("톡스레이", "카톡 대화 분석").
  // English visitors can use ?lang=en or the top-bar KO/EN switcher.
  return 'ko';
}

export function getFormatDisplayName(fmt: ExportFormat, lang: Language): string {
  const koMap: Record<ExportFormat, string> = {
    'pc-win': '카카오톡 PC (.txt)',
    'mobile-kr': '카카오톡 모바일 한글 (.txt)',
    'mobile-dot': '카카오톡 모바일 (.txt)',
    'mobile-en': '카카오톡 모바일 영문 (.txt)',
    'mac-csv': '카카오톡 Mac (.csv)',
    'whatsapp-ios': 'WhatsApp iOS (.txt / .zip)',
    'whatsapp-android': 'WhatsApp Android (.txt / .zip)',
    'telegram-json': 'Telegram 내보내기 (.json)',
    'line-txt': 'LINE 대화 내보내기 (.txt)',
    'instagram-json': 'Instagram DM (.json)',
    unknown: '일반 텍스트 대화',
  };
  const enMap: Record<ExportFormat, string> = {
    'pc-win': 'KakaoTalk PC (.txt)',
    'mobile-kr': 'KakaoTalk Mobile KR (.txt)',
    'mobile-dot': 'KakaoTalk Mobile (.txt)',
    'mobile-en': 'KakaoTalk Mobile EN (.txt)',
    'mac-csv': 'KakaoTalk Mac (.csv)',
    'whatsapp-ios': 'WhatsApp iOS (.txt / .zip)',
    'whatsapp-android': 'WhatsApp Android (.txt / .zip)',
    'telegram-json': 'Telegram Export (.json)',
    'line-txt': 'LINE Chat Export (.txt)',
    'instagram-json': 'Instagram DM (.json)',
    unknown: 'Text Chat Export',
  };
  return lang === 'en' ? enMap[fmt] : koMap[fmt];
}

export function formatReplyDurationLang(
  seconds: number | null,
  lang: Language
): string {
  if (seconds === null || !Number.isFinite(seconds)) return '-';
  if (lang === 'en') {
    if (seconds < 60) return `${Math.max(1, Math.round(seconds))}s`;
    const mins = seconds / 60;
    if (mins < 60) return `${mins < 10 ? mins.toFixed(1) : Math.round(mins)}m`;
    const hours = Math.floor(mins / 60);
    const remMins = Math.round(mins % 60);
    return remMins > 0 ? `${hours}h ${remMins}m` : `${hours}h`;
  }
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))}초`;
  const mins = seconds / 60;
  if (mins < 60) return `${mins < 10 ? mins.toFixed(1) : Math.round(mins)}분`;
  const hours = Math.floor(mins / 60);
  const remMins = Math.round(mins % 60);
  return remMins > 0 ? `${hours}시간 ${remMins}분` : `${hours}시간`;
}

export function formatDateLang(d: Date, lang: Language): string {
  if (lang === 'en') {
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

export function getWeekdayLabels(lang: Language): string[] {
  return lang === 'en'
    ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    : ['일', '월', '화', '수', '목', '금', '토'];
}

export function getReplyBucketLabel(
  id: 'instant' | 'fast' | 'normal' | 'slow' | 'late',
  lang: Language
): { title: string; range: string } {
  if (lang === 'en') {
    switch (id) {
      case 'instant':
        return { title: 'Lightning', range: '< 1 min' };
      case 'fast':
        return { title: 'Quick', range: '1–5 min' };
      case 'normal':
        return { title: 'Casual', range: '5–30 min' };
      case 'slow':
        return { title: 'Slow', range: '30m–2h' };
      case 'late':
        return { title: 'Delayed', range: '2–6 hrs' };
    }
  }
  switch (id) {
    case 'instant':
      return { title: '번개 칼답', range: '1분 이내' };
    case 'fast':
      return { title: '빠른 답장', range: '1~5분' };
    case 'normal':
      return { title: '여유 템포', range: '5~30분' };
    case 'slow':
      return { title: '느긋 답장', range: '30분~2시간' };
    case 'late':
      return { title: '장기 텀', range: '2~6시간' };
  }
}

export function formatHourLabel(hour: number, lang: Language): string {
  if (lang === 'en') {
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    return `${h12}${hour < 12 ? 'a' : 'p'}`;
  }
  return `${hour}시`;
}
