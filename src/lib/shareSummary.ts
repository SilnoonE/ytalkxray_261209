import type { ChatAnalysis, Language } from '../types/chat';
import { formatDisplayName, formatNumber } from './formatters';
import { formatReplyDurationLang } from './i18n';
import { SITE_URL, type KakaoFeedPayload } from './kakaoShare';

export const SITE_SHARE_MESSAGE =
  '우리 카톡 언제부터 식었는지, 단톡방 실세는 누군지 1초 만에 나온대 ㅋㅋ 서버 전송 0%라 안심하고 해봐!';

export function buildSiteShareCopyText(lang: Language = 'ko'): string {
  if (lang === 'en') {
    return `🔍 TalkXray — 0% Server-Upload Chat X-Ray\nFind out when replies started cooling down, who texts first, and who rules the group chat (KakaoTalk · WhatsApp · Telegram · LINE · Instagram)!\n👉 ${SITE_URL}`;
  }
  return `🔍 톡스레이 — 서버 전송 0% 카톡 대화 X-Ray\n${SITE_SHARE_MESSAGE}\n👉 ${SITE_URL}`;
}

export function buildShareSummaryText(
  analysis: ChatAnalysis,
  anonymize: boolean,
  lang: Language = 'ko'
): string {
  const dn = (name: string, idx: number) =>
    formatDisplayName(name, anonymize, idx);
  const en = lang === 'en';

  if (analysis.mode === 'group' && analysis.participants.length >= 3) {
    const top3 = analysis.participants.slice(0, 3);
    const medals = ['🥇', '🥈', '🥉'];
    const lines = top3.map((p, idx) => {
      const badge = p.badges[0];
      const badgeText = badge ? ` · ${badge.icon} ${badge.title}` : '';
      return en
        ? `${medals[idx]} ${dn(p.name, idx)} (${Math.round(p.sharePercent)}% share${badgeText})`
        : `${medals[idx]} ${dn(p.name, idx)} (지분 ${Math.round(p.sharePercent)}%${badgeText})`;
    });
    const quiet = analysis.participants[analysis.participants.length - 1];
    const quietIdx = analysis.participants.length - 1;

    if (en) {
      return [
        `👑 TalkXray Group Power Ranking (${formatNumber(analysis.totalMessages)} msgs)`,
        ...lines,
        `👻 Quietest member: ${dn(quiet.name, quietIdx)} (${Math.round(quiet.sharePercent)}%)`,
        '',
        '🔒 0% Server Upload · 100% Local Browser Analysis',
        `👉 Analyze your group chat free: ${SITE_URL}`,
      ].join('\n');
    }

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

  if (en) {
    const lines = [
      `🔍 TalkXray Chat Analysis (${analysis.totalDays} days · ${formatNumber(analysis.totalMessages)} msgs)`,
      `❤️ Relationship Temp: ${analysis.score}/100 (${analysis.scoreTitle})`,
    ];
    if (p1 && p2) {
      lines.push(
        `⚡ Median Reply: ${n1} ${formatReplyDurationLang(p1.medianReplySec, 'en')} vs ${n2} ${formatReplyDurationLang(p2.medianReplySec, 'en')}`,
        `💬 Who Texts First: ${n1} ${Math.round(p1.starterPercent)}% · ${n2} ${Math.round(p2.starterPercent)}%`
      );
    }
    if (analysis.cooling?.headline) {
      lines.push(`🧊 Trend: ${analysis.cooling.headline}`);
    }
    lines.push(
      '',
      '🔒 0% Server Upload · 100% Local Analysis (no raw chat included)',
      `👉 Try free on your chat: ${SITE_URL}`
    );
    return lines.join('\n');
  }

  const lines = [
    `🔍 톡스레이 카톡 X-Ray 결과 (${analysis.totalDays}일 · ${formatNumber(analysis.totalMessages)}개 대화)`,
    `❤️ 관계 온도: ${analysis.score}점 (${analysis.scoreTitle})`,
  ];

  if (p1 && p2) {
    lines.push(
      `⚡ 평균 답장: ${n1} ${formatReplyDurationLang(p1.medianReplySec, 'ko')} vs ${n2} ${formatReplyDurationLang(p2.medianReplySec, 'ko')}`,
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

export function buildKakaoSitePayload(lang: Language = 'ko'): KakaoFeedPayload {
  if (lang === 'en') {
    return {
      title: 'When Did Our Chat Start Cooling Down? (TalkXray)',
      description:
        'Reply speed trends, who texts first, and group chat rankings — 100% local in your browser with 0 bytes uploaded.',
      buttonTitle: 'Analyze My Chat Free',
      url: SITE_URL,
    };
  }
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
  anonymize: boolean,
  lang: Language = 'ko'
): KakaoFeedPayload {
  const dn = (name: string, idx: number) =>
    formatDisplayName(name, anonymize, idx);
  const en = lang === 'en';

  if (analysis.mode === 'group' && analysis.participants.length >= 3) {
    const boss = analysis.participants[0];
    const badge = boss.badges[0];
    const badgeLabel = badge ? `${badge.icon} ${badge.title} · ` : '';
    return {
      title: en
        ? `👑 #1 in Our Group Chat is ${dn(boss.name, 0)} (${Math.round(boss.sharePercent)}%)!`
        : `👑 우리 단톡방 1위는 ${dn(boss.name, 0)} (${Math.round(boss.sharePercent)}%)!`,
      description: en
        ? `${badgeLabel}${formatNumber(analysis.totalMessages)} messages analyzed. Check your group ranking too!`
        : `${badgeLabel}총 ${formatNumber(analysis.totalMessages)}개 대화 분석 결과. 우리 방 서열도 확인해 보세요!`,
      buttonTitle: en ? 'Rank Our Group Chat' : '우리 단톡방도 분석해보기',
      url: SITE_URL,
    };
  }

  const p1 = analysis.participants[0];
  const p2 = analysis.participants[1];
  const starterInfo =
    p1 && p2
      ? en
        ? `First-text ${dn(p1.name, 0)} ${Math.round(p1.starterPercent)}% vs ${dn(p2.name, 1)} ${Math.round(p2.starterPercent)}%`
        : `선톡 ${dn(p1.name, 0)} ${Math.round(p1.starterPercent)}% vs ${dn(p2.name, 1)} ${Math.round(p2.starterPercent)}%`
      : '';

  return {
    title: en
      ? `❤️ Our Chat Temp: ${analysis.score}/100 · ${analysis.scoreTitle}`
      : `❤️ 우리 카톡 관계 온도 ${analysis.score}점 · ${analysis.scoreTitle}`,
    description: [analysis.cooling?.headline, starterInfo]
      .filter(Boolean)
      .join(' · '),
    buttonTitle: en ? 'Check My Chat Temp' : '나도 카톡 온도 측정하기',
    url: SITE_URL,
  };
}
