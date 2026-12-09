export function formatReplyDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return '-';
  if (seconds < 60) {
    return `${Math.max(1, Math.round(seconds))}초`;
  }
  const minutes = seconds / 60;
  if (minutes < 60) {
    return minutes < 10 ? `${minutes.toFixed(1)}분` : `${Math.round(minutes)}분`;
  }
  const hours = Math.floor(minutes / 60);
  const remMin = Math.round(minutes % 60);
  return remMin > 0 ? `${hours}시간 ${remMin}분` : `${hours}시간`;
}

export function formatMinutesShort(minutes: number | null): string {
  if (minutes === null || !Number.isFinite(minutes)) return '-';
  return formatReplyDuration(minutes * 60);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('ko-KR').format(Math.round(n));
}

export function formatDateKorean(d: Date): string {
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function formatDisplayName(
  name: string,
  anonymize: boolean,
  index: number
): string {
  if (!anonymize) return name;
  const trimmed = name.trim();
  if (!trimmed) return `멤버 ${index + 1}`;
  if (trimmed.length === 1) return `${trimmed}*`;
  // Show first character + asterisks or alphabetic alias for privacy
  const firstChar = Array.from(trimmed)[0];
  return `${firstChar}${'*'.repeat(Math.min(2, Math.max(1, Array.from(trimmed).length - 1)))}`;
}

export function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
