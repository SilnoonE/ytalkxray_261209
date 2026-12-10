import type { ChatAnalysis } from '../types/chat';
import {
  formatDisplayName,
  formatNumber,
  formatReplyDuration,
} from './formatters';
import { SITE_URL, type KakaoFeedPayload } from './kakaoShare';

export const SITE_SHARE_MESSAGE =
  '우리 카톡 언제부터 식었는지, 단톡방 실세는 누군지 1초 만에 나온대 ㅋㅋ 서버 전송 0%라 안심하고 해봐!';

export function buildSiteShareCopyText(): string {
  return `🔍 톡스레이 — 서버 전송 0% 카톡 대화 X-Ray\n${SITE_SHARE_MESSAGE}\n👉 ${SITE_URL}`;
}

export function buildShareSummaryText(
  analysis: ChatAnalysis,
  anonymize: boolean
): string {
  const dn = (name: string, idx: number) =>
    formatDisplayName(name, anonymize, idx);

  if (analysis.mode === 'group' && analysis.participants.length >= 3) {
    const top3 = analysis.participants.slice(0, 3);
    const medals = ['🥇', '🥈', '🥉'];
    const lines = top3.map((p, idx) => {
      const badge = p.badges[0];
      const badgeText = badge ? ` · ${badge.icon} ${badge.title}` : '';
      return `${medals[idx]} ${dn(p.name, idx)} (지분 ${Math.round(p.sharePercent)}%${badgeText})`;
    });
    const quiet = analysis.participants[analysis.participants.length - 1];
    const quietIdx = analysis.participants.length - 1;

    return [
      `👑 톡스레이 단톡방 권력 서열 X-Ray (${formatNumber(analysis.totalMessages)}개 대화)`,
      ...lines,
      `👻 조용한 회원: ${dn(quiet.name, quietIdx)} (지분 ${Math.round(quiet.sharePercent)}%)`,
      '',
      '🔒 서버 전송 0% · 내 기기에서만 분석 (원문 미포함)',
      `👉 우리 단톡방 서열도 무료 분석하기: ${SITE_URL}`,
    ].join('\n');
  }

  const p1 = analysis.participants[0];
  const p2 = analysis.participants[1];
  const n1 = p1 ? dn(p1.name, 0) : 'A';
  const n2 = p2 ? dn(p2.name, 1) : 'B';

  const lines = [
    `🔍 톡스레이 카톡 X-Ray 결과 (${analysis.totalDays}일 · ${formatNumber(analysis.totalMessages)}개 대화)`,
    `❤️ 관계 온도: ${analysis.score}점 (${analysis.scoreTitle})`,
  ];

  if (p1 && p2) {
    lines.push(
      `⚡ 평균 답장: ${n1} ${formatReplyDuration(p1.medianReplySec)} vs ${n2} ${formatReplyDuration(p2.medianReplySec)}`,
      `💬 선톡 비율: ${n1} ${Math.round(p1.starterPercent)}% · ${n2} ${Math.round(p2.starterPercent)}%`
    );
  }

  if (analysis.cooling?.headline) {
    lines.push(`🧊 온도 진단: ${analysis.cooling.headline}`);
  }

  lines.push(
    '',
    '🔒 서버 전송 0% · 내 기기에서만 분석 (원문 미포함)',
    `👉 우리 대화도 무료 분석하기: ${SITE_URL}`
  );

  return lines.join('\n');
}

export function buildKakaoSitePayload(): KakaoFeedPayload {
  return {
    title: '우리 카톡, 언제부터 식었을까? (톡스레이)',
    description:
      '답장 속도 변화·선톡 비율·단톡방 권력 서열까지! 서버 전송 0%로 1초 만에 분석해 보세요.',
    buttonTitle: '나도 1초 만에 분석해보기',
    url: SITE_URL,
  };
}

export function buildKakaoResultPayload(
  analysis: ChatAnalysis,
  anonymize: boolean
): KakaoFeedPayload {
  const dn = (name: string, idx: number) =>
    formatDisplayName(name, anonymize, idx);

  if (analysis.mode === 'group' && analysis.participants.length >= 3) {
    const boss = analysis.participants[0];
    const badge = boss.badges[0];
    const badgeLabel = badge ? `${badge.icon} ${badge.title} 등극 · ` : '';
    return {
      title: `👑 우리 단톡방 1위는 ${dn(boss.name, 0)} (${Math.round(boss.sharePercent)}%)!`,
      description: `${badgeLabel}총 ${formatNumber(analysis.totalMessages)}개 대화 분석 결과. 우리 방 서열도 확인해 보세요!`,
      buttonTitle: '우리 단톡방도 분석해보기',
      url: SITE_URL,
    };
  }

  const p1 = analysis.participants[0];
  const p2 = analysis.participants[1];
  const starterInfo =
    p1 && p2
      ? `선톡 ${dn(p1.name, 0)} ${Math.round(p1.starterPercent)}% vs ${dn(p2.name, 1)} ${Math.round(p2.starterPercent)}%`
      : '';

  return {
    title: `❤️ 우리 카톡 관계 온도 ${analysis.score}점 · ${analysis.scoreTitle}`,
    description: [analysis.cooling?.headline, starterInfo]
      .filter(Boolean)
      .join(' · '),
    buttonTitle: '나도 카톡 온도 측정하기',
    url: SITE_URL,
  };
}
