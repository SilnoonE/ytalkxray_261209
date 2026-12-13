import { useState } from 'react';
import { Check, Copy, Link2, Share2, ShieldCheck, X } from 'lucide-react';
import type { ChatAnalysis, Language } from '../types/chat';
import {
  SITE_URL,
  shareViaKakaoOrFallback,
} from '../lib/kakaoShare';
import {
  buildKakaoResultPayload,
  buildKakaoSitePayload,
  buildShareSummaryText,
  buildSiteShareCopyText,
} from '../lib/shareSummary';
import { trackEvent } from '../lib/analytics';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  analysis?: ChatAnalysis | null;
  anonymize?: boolean;
  initialTab?: 'site' | 'result';
  lang?: Language;
}

export function ShareModal({
  open,
  onClose,
  analysis = null,
  anonymize = false,
  initialTab = 'site',
  lang = 'ko',
}: ShareModalProps) {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<'site' | 'result'>(
    analysis && initialTab === 'result' ? 'result' : 'site'
  );
  const [toast, setToast] = useState<string | null>(null);

  if (!open) return null;

  const activeTab: 'site' | 'result' = analysis ? tab : 'site';
  const resultSummaryText = analysis
    ? buildShareSummaryText(analysis, anonymize, lang)
    : '';
  const kakaoPayload =
    activeTab === 'result' && analysis
      ? buildKakaoResultPayload(analysis, anonymize, lang)
      : buildKakaoSitePayload(lang);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const copyText = async (text: string, successMsg: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      flash(successMsg);
    } catch {
      flash(
        isEn
          ? 'Could not copy automatically. Please copy the URL from your address bar.'
          : '복사에 실패했어요. 주소창에서 직접 복사해 주세요.'
      );
    }
  };

  const handleKakaoShare = async () => {
    trackEvent('share_action', { tab: activeTab, channel: 'kakao', lang });
    const outcome = await shareViaKakaoOrFallback(kakaoPayload);
    if (outcome === 'kakao') {
      flash(isEn ? 'Opened KakaoTalk share window!' : '카카오톡 공유 창을 열었어요!');
    } else if (outcome === 'native') {
      flash(
        isEn
          ? 'Opened share sheet! Pick any chat app to send.'
          : '공유 시트를 열었어요! 카카오톡을 선택해 보내보세요.'
      );
    } else if (outcome === 'copied') {
      flash(
        isEn
          ? 'Copied share text & link! Paste it in any chat.'
          : '공유 문구와 링크를 복사했어요! 카톡방에 바로 붙여넣으세요.'
      );
    }
  };

  const handleNativeShare = async () => {
    trackEvent('share_action', { tab: activeTab, channel: 'native', lang });
    const text =
      activeTab === 'result' && analysis
        ? resultSummaryText
        : buildSiteShareCopyText(lang);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: kakaoPayload.title,
          text,
          url: SITE_URL,
        });
        flash(isEn ? 'Opened share sheet!' : '공유 창을 열었어요!');
        return;
      } catch {
        return;
      }
    }
    await copyText(
      text,
      isEn
        ? 'Copied share text & link to clipboard!'
        : '공유 문구와 링크를 클립보드에 복사했어요!'
    );
  };

  const openSocial = (platform: 'x' | 'threads') => {
    trackEvent('share_action', { tab: activeTab, channel: platform, lang });
    const shareText =
      activeTab === 'result' && analysis
        ? `${kakaoPayload.title}\n${kakaoPayload.description}\n${SITE_URL}`
        : `${kakaoPayload.title}\n${kakaoPayload.description}`;
    const url =
      platform === 'x'
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(SITE_URL)}`
        : `https://www.threads.net/intent/post?text=${encodeURIComponent(`${shareText}\n${SITE_URL}`)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#1C1917] bg-[#FAF8F4] p-6 shadow-[8px_8px_0px_#1C1917] dark:border-[#4A463D] dark:bg-[#1C1B18] dark:shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#FEE500] px-2.5 py-0.5 text-xs font-extrabold text-[#1C1917]">
              <Share2 className="h-3 w-3" />
              <span>
                {isEn ? 'Share with Friends & Group Chats' : '친구 · 단톡방에 공유하기'}
              </span>
            </span>
            <h2 className="mt-2 text-xl font-black text-[#1C1917] dark:text-[#F3EFE6]">
              {activeTab === 'result'
                ? isEn
                  ? 'Share Analysis Summary'
                  : '분석 결과 요약 공유'
                : isEn
                ? 'Share Talk X-Ray'
                : '톡스레이 홈페이지 공유'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#78716C] transition hover:bg-black/5 hover:text-[#1C1917] dark:hover:bg-white/10 dark:hover:text-white"
            aria-label={isEn ? 'Close' : '닫기'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {analysis && (
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#1C1917]/15 bg-[#EFECE4] p-1 dark:border-white/10 dark:bg-[#262420]">
            <button
              onClick={() => setTab('result')}
              className={`rounded-xl py-2 text-xs font-extrabold transition sm:text-sm ${
                activeTab === 'result'
                  ? 'bg-[#1C1917] text-[#FEE500] dark:bg-[#FEE500] dark:text-[#1C1917]'
                  : 'text-[#6B655C] hover:text-[#1C1917] dark:text-[#A39D92]'
              }`}
            >
              {isEn ? '📊 My Results' : '📊 내 분석 결과 정보'}
            </button>
            <button
              onClick={() => setTab('site')}
              className={`rounded-xl py-2 text-xs font-extrabold transition sm:text-sm ${
                activeTab === 'site'
                  ? 'bg-[#1C1917] text-[#FEE500] dark:bg-[#FEE500] dark:text-[#1C1917]'
                  : 'text-[#6B655C] hover:text-[#1C1917] dark:text-[#A39D92]'
              }`}
            >
              {isEn ? '🌐 Site Link' : '🌐 홈페이지 주소 추천'}
            </button>
          </div>
        )}

        {/* Share Card Preview */}
        <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[#1C1917] bg-white shadow-[4px_4px_0px_rgba(28,25,23,0.12)] dark:border-[#3A3730] dark:bg-[#23211D]">
          <div className="flex items-center justify-between border-b border-[#EFECE4] bg-[#FEE500]/30 px-4 py-2 text-[11px] font-extrabold text-[#57534E] dark:border-[#2F2D27] dark:bg-[#FEE500]/10 dark:text-[#D6D1C7]">
            <span>
              {isEn ? '💬 Share Card Preview' : '💬 카카오톡 공유 카드 미리보기'}
            </span>
            <span className="font-num text-[#78716C] dark:text-[#9A9489]">
              ytalkxray.kr
            </span>
          </div>
          <div className="p-4">
            <div className="text-sm font-black text-[#1C1917] dark:text-[#F3EFE6]">
              {kakaoPayload.title}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#A39D92]">
              {kakaoPayload.description}
            </p>
            <div className="mt-3 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] py-2 text-center text-xs font-extrabold text-[#1C1917] dark:border-[#35322B] dark:bg-[#2B2924] dark:text-[#F3EFE6]">
              {kakaoPayload.buttonTitle}
            </div>
          </div>
        </div>

        {/* Result Text Preview Box */}
        {activeTab === 'result' && analysis && (
          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#57534E] dark:text-[#A39D92]">
              <span>
                {isEn
                  ? 'Ready-to-paste text summary'
                  : '카톡방 붙여넣기용 요약 텍스트'}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {anonymize
                  ? isEn
                    ? 'Names masked'
                    : '이름 익명화 적용됨'
                  : isEn
                  ? 'No raw chat included'
                  : '대화 원문 미포함'}
              </span>
            </div>
            <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#E2DACB] bg-white p-3.5 font-sans text-xs leading-relaxed text-[#1C1917] dark:border-[#333029] dark:bg-[#161512] dark:text-[#E7E2D8]">
              {resultSummaryText}
            </pre>
          </div>
        )}

        {/* Primary Share CTA */}
        {isEn ? (
          <button
            onClick={handleNativeShare}
            className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-[#1C1917] bg-[#FEE500] px-5 py-3.5 text-sm font-black text-[#191919] shadow-[4px_4px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#ffea2b] active:translate-y-0.5"
          >
            <Share2 className="h-4.5 w-4.5 shrink-0" />
            <span>
              {activeTab === 'result'
                ? 'Share Result Summary'
                : 'Share Talk X-Ray Link'}
            </span>
          </button>
        ) : (
          <button
            onClick={handleKakaoShare}
            className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-[#1C1917] bg-[#FEE500] px-5 py-3.5 text-sm font-black text-[#191919] shadow-[4px_4px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#ffea2b] active:translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor">
              <path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.87 5.33 4.68 6.75l-1 3.69c-.08.3.26.54.52.37l4.31-2.85c.49.06.99.09 1.49.09 5.52 0 10-3.58 10-8S17.52 3 12 3z" />
            </svg>
            <span>
              {activeTab === 'result'
                ? '카카오톡으로 결과 카드 보내기'
                : '카카오톡으로 친구에게 보내기'}
            </span>
          </button>
        )}

        {/* Secondary Copy Actions */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {activeTab === 'result' && analysis ? (
            <button
              onClick={() => {
                trackEvent('share_action', { tab: 'result', channel: 'copy_text', lang });
                copyText(
                  resultSummaryText,
                  isEn
                    ? 'Copied summary! Paste it in WhatsApp, iMessage, or group chat.'
                    : '결과 요약 텍스트를 복사했어요! 카톡방에 붙여넣으세요.'
                );
              }}
              className="flex items-center justify-center gap-1.5 rounded-2xl border-[1.5px] border-[#1C1917] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:bg-[#FFF9DB] dark:border-[#4A463D] dark:bg-[#25231E] dark:text-[#F3EFE6] dark:shadow-none"
            >
              <Copy className="h-4 w-4 text-[#B45309] dark:text-[#FEE500]" />
              <span>{isEn ? 'Copy Summary' : '결과 텍스트 복사'}</span>
            </button>
          ) : (
            <button
              onClick={() => {
                trackEvent('share_action', { tab: 'site', channel: 'copy_url', lang });
                copyText(
                  SITE_URL,
                  isEn
                    ? 'Copied site URL (ytalkxray.kr)!'
                    : '홈페이지 주소(ytalkxray.kr)를 복사했어요!'
                );
              }}
              className="flex items-center justify-center gap-1.5 rounded-2xl border-[1.5px] border-[#1C1917] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:bg-[#FFF9DB] dark:border-[#4A463D] dark:bg-[#25231E] dark:text-[#F3EFE6] dark:shadow-none"
            >
              <Link2 className="h-4 w-4 text-[#B45309] dark:text-[#FEE500]" />
              <span>{isEn ? 'Copy URL' : '주소만 복사'}</span>
            </button>
          )}

          <button
            onClick={() => {
              trackEvent('share_action', {
                tab: activeTab,
                channel: activeTab === 'result' ? 'copy_url' : 'copy_text',
                lang,
              });
              copyText(
                activeTab === 'result' && analysis
                  ? SITE_URL
                  : buildSiteShareCopyText(lang),
                activeTab === 'result'
                  ? isEn
                    ? 'Copied site URL (ytalkxray.kr)!'
                    : '홈페이지 주소(ytalkxray.kr)를 복사했어요!'
                  : isEn
                  ? 'Copied invite message & link!'
                  : '추천 멘트와 링크를 복사했어요!'
              );
            }}
            className="flex items-center justify-center gap-1.5 rounded-2xl border-[1.5px] border-[#1C1917] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:bg-[#FFF9DB] dark:border-[#4A463D] dark:bg-[#25231E] dark:text-[#F3EFE6] dark:shadow-none"
          >
            <Copy className="h-4 w-4 text-sky-600 dark:text-[#22D3EE]" />
            <span>
              {activeTab === 'result'
                ? isEn
                  ? 'Copy Site URL'
                  : '사이트 링크 복사'
                : isEn
                ? 'Copy Pitch + Link'
                : '멘트 + 링크 복사'}
            </span>
          </button>
        </div>

        {/* Social + Native Row */}
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          <button
            onClick={isEn ? handleKakaoShare : handleNativeShare}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E2DACB] bg-[#F3EFE6] py-2 text-xs font-bold text-[#44403C] transition hover:border-[#1C1917] dark:border-[#36332C] dark:bg-[#25231E] dark:text-[#D6D1C7]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{isEn ? 'KakaoTalk' : '더보기 공유'}</span>
          </button>
          <button
            onClick={() => openSocial('x')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E2DACB] bg-[#F3EFE6] py-2 text-xs font-bold text-[#44403C] transition hover:border-[#1C1917] dark:border-[#36332C] dark:bg-[#25231E] dark:text-[#D6D1C7]"
          >
            <span>𝕏</span>
            <span>{isEn ? 'Share on X' : 'X 공유'}</span>
          </button>
          <button
            onClick={() => openSocial('threads')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E2DACB] bg-[#F3EFE6] py-2 text-xs font-bold text-[#44403C] transition hover:border-[#1C1917] dark:border-[#36332C] dark:bg-[#25231E] dark:text-[#D6D1C7]"
          >
            <span>@</span>
            <span>{isEn ? 'Threads' : '스레드'}</span>
          </button>
        </div>

        {toast && (
          <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-200">
            <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}
