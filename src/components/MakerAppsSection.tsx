import { ExternalLink, Smartphone, Sparkles } from 'lucide-react';
import type { Language } from '../types/chat';
import { trackEvent } from '../lib/analytics';

interface MakerAppsSectionProps {
  placement: 'landing' | 'dashboard';
  lang?: Language;
}

interface PromoApp {
  id: string;
  emoji: string;
  badge: string;
  badgeClass: string;
  title: string;
  desc: string;
  primaryLabel: string;
  primaryUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}

const MAKER_APPS_KO: PromoApp[] = [
  {
    id: 'love_type_app',
    emoji: '💘',
    badge: '연애 · 심리',
    badgeClass: 'bg-[#FFE4E6] text-[#9F1239]',
    title: '연애 성격 테스트',
    desc: '카톡 분석에 이어, 내 진짜 연애 성향과 썸 밀당 스타일까지 1분 테스트로 확인해 보세요.',
    primaryLabel: 'Google Play 무료 설치',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.testapp.fifteenthapp_pshocology',
  },
  {
    id: 'naming_studio_app',
    emoji: '✨',
    badge: '작명 · 닉네임',
    badgeClass: 'bg-[#EDE9FE] text-[#5B21B6]',
    title: '이름공방',
    desc: '커플 애칭, 닉네임, 게임 아이디, 브랜드 이름까지 감성적인 단어 조합으로 바로 만들어 보세요.',
    primaryLabel: 'Google Play 무료 설치',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.twentytwo_naming',
  },
  {
    id: 'tradingnote_flagship',
    emoji: '📈',
    badge: '인기 1위 · 투자',
    badgeClass: 'bg-[#FEE500] text-[#1C1917]',
    title: '주식매매노트',
    desc: '내 매매 기록과 수익률, 이동평균 원가를 한눈에 정리하는 투자 다이어리. 웹에서도 무료 분석!',
    primaryLabel: 'Google Play 앱',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.thirteenthapp_stockmemo',
    secondaryLabel: '웹사이트 보기',
    secondaryUrl: 'https://tradingnote.kr/',
  },
];

const MAKER_APPS_EN: PromoApp[] = [
  {
    id: 'love_type_app',
    emoji: '💘',
    badge: 'Dating · Quiz',
    badgeClass: 'bg-[#FFE4E6] text-[#9F1239]',
    title: 'Love Personality Test',
    desc: 'Curious about your texting and dating attachment style? Take a 1-minute personality quiz on Android.',
    primaryLabel: 'Free on Google Play',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.testapp.fifteenthapp_pshocology',
  },
  {
    id: 'naming_studio_app',
    emoji: '✨',
    badge: 'Names · Nicknames',
    badgeClass: 'bg-[#EDE9FE] text-[#5B21B6]',
    title: 'Naming Studio',
    desc: 'Generate couple nicknames, gamer tags, and aesthetic brand names from curated word combos.',
    primaryLabel: 'Free on Google Play',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.twentytwo_naming',
  },
  {
    id: 'tradingnote_flagship',
    emoji: '📈',
    badge: '#1 Flagship · Finance',
    badgeClass: 'bg-[#FEE500] text-[#1C1917]',
    title: 'Trading Note',
    desc: 'Track stock trades, realized P&L, and moving-average cost basis cleanly — available on Android & Web.',
    primaryLabel: 'Google Play App',
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.thirteenthapp_stockmemo',
    secondaryLabel: 'Visit Web',
    secondaryUrl: 'https://tradingnote.kr/',
  },
];

export function MakerAppsSection({
  placement,
  lang = 'ko',
}: MakerAppsSectionProps) {
  const isEn = lang === 'en';
  const apps = isEn ? MAKER_APPS_EN : MAKER_APPS_KO;

  return (
    <section
      className={
        placement === 'landing'
          ? 'mx-auto max-w-5xl px-4 pb-12 sm:px-6'
          : 'pt-2'
      }
      aria-label={
        isEn ? "Maker's other free apps and tools" : '만든 사람의 다른 무료 앱과 서비스'
      }
    >
      <div className="paper-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-[#FFF9DB] px-3 py-0.5 text-xs font-extrabold text-[#92400E] dark:border-[#FEE500]/40 dark:bg-[#FEE500]/15 dark:text-[#FEE500]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {isEn
                  ? 'More Free Apps by the Maker'
                  : '만든 사람의 다른 무료 앱 · 서비스'}
              </span>
            </span>
            <h2 className="mt-2.5 text-lg font-black tracking-tight text-[#1C1917] sm:text-xl dark:text-[#F3EFE6]">
              {isEn
                ? 'Enjoyed Talk X-Ray? Check out these too'
                : '톡스레이가 재밌었다면, 이런 앱도 있어요'}
            </h2>
            <p className="mt-1 text-xs text-[#57534E] sm:text-sm dark:text-[#A39D92]">
              {isEn
                ? 'Free mobile apps and web utilities built and maintained by indie developer Silnoon.'
                : '같은 개발자(Silnoon)가 직접 만들고 운영하는 무료 앱과 웹 도구입니다.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 self-start rounded-full bg-[#F3EFE6] px-3 py-1 text-[11px] font-bold text-[#57534E] sm:self-auto dark:bg-[#262420] dark:text-[#A39D92]">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Silnoon Maker Studio</span>
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {apps.map((app) => (
            <div
              key={app.id}
              className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#1C1917] bg-[#FAF8F4] p-4 shadow-[3px_3px_0px_rgba(28,25,23,0.12)] transition hover:-translate-y-0.5 hover:bg-white dark:border-[#3A3730] dark:bg-[#23211D] dark:shadow-none dark:hover:border-[#FEE500]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border border-[#1C1917]/70 px-2.5 py-0.5 text-[11px] font-extrabold dark:border-white/20 ${app.badgeClass}`}
                  >
                    <span>{app.emoji}</span>
                    <span>{app.badge}</span>
                  </span>
                </div>
                <h3 className="mt-3 text-base font-black text-[#1C1917] dark:text-[#F3EFE6]">
                  {app.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#A39D92]">
                  {app.desc}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={app.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('cross_promo_click', {
                      target_id: app.id,
                      link_type: 'play_store',
                      placement,
                      lang,
                    })
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#1C1917] bg-[#1C1917] px-3 py-2 text-xs font-extrabold text-[#FAF8F4] transition hover:bg-[#332E2A] dark:border-[#FEE500]/50 dark:bg-[#FEE500] dark:text-[#1C1917] dark:hover:bg-[#ffea2b]"
                >
                  <span>{app.primaryLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>

                {app.secondaryUrl && app.secondaryLabel && (
                  <a
                    href={app.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('cross_promo_click', {
                        target_id: app.id,
                        link_type: 'website',
                        placement,
                        lang,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1 rounded-xl border-[1.5px] border-[#1C1917] bg-white px-3 py-2 text-xs font-extrabold text-[#1C1917] transition hover:bg-[#FFF9DB] dark:border-[#4A463D] dark:bg-[#191815] dark:text-[#E7E2D8]"
                  >
                    <span>{app.secondaryLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
