import { useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import type { Language } from '../types/chat';
import { trackEvent } from '../lib/analytics';

interface HowToVideoPlayerProps {
  compact?: boolean;
  lang?: Language;
  chapters?: Array<{ label: string; desc: string; startSec: number }>;
}

const DEFAULT_CHAPTERS_KO = [
  { label: '01 · 대화 내보내기', desc: '채팅방 메뉴 → 대화 내보내기(.txt / .zip / .json) 저장', startSec: 0 },
  { label: '02 · 1초 로컬 분석', desc: '파일 선택 또는 붙여넣기만 하면 서버 전송 0% 즉시 계산', startSec: 7.4 },
  { label: '03 · 식은 시점·선톡', desc: '수면 제외 답장 속도 그래프 & 심층 패턴 확인', startSec: 15.7 },
  { label: '04 · 익명화 & 공유', desc: '이름 가리고 1080×1920 카드 저장·카톡 전송', startSec: 24.6 },
];

const DEFAULT_CHAPTERS_EN = [
  { label: '01 · Export Chat', desc: 'Export chat without media (.txt, .zip, .csv, or .json)', startSec: 0 },
  { label: '02 · Instant Local Scan', desc: 'Upload or paste text — 100% browser RAM, 0 bytes sent', startSec: 7.4 },
  { label: '03 · Speed & Sessions', desc: 'Sleep-filtered reply speed trend, starters & deep stats', startSec: 15.7 },
  { label: '04 · Mask & Share', desc: 'Hide real names & export 1080×1920 story cards', startSec: 24.6 },
];

export function HowToVideoPlayer({
  compact = false,
  lang = 'ko',
  chapters,
}: HowToVideoPlayerProps) {
  const isEn = lang === 'en';
  const activeChapters =
    chapters ?? (isEn ? DEFAULT_CHAPTERS_EN : DEFAULT_CHAPTERS_KO);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const playFrom = (sec: number, idx: number) => {
    const firstPlay = !started;
    setActiveIdx(idx);
    setStarted(true);
    if (firstPlay) {
      trackEvent('howto_video_play', {
        ui_source: compact ? 'modal' : 'landing',
        lang,
      });
    }
    if (idx > 0) {
      trackEvent('howto_video_chapter', { chapter_index: idx + 1, lang });
    }
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = sec;
    v.play().catch(() => {});
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    let current = 0;
    for (let i = 0; i < activeChapters.length; i++) {
      if (t >= activeChapters[i].startSec - 0.3) current = i;
    }
    setActiveIdx(current);
  };

  if (compact) {
    return (
      <div className="overflow-hidden rounded-2xl border-2 border-[#1C1917] bg-[#141311] shadow-[4px_4px_0px_#1C1917] dark:border-[#4A463D] dark:shadow-none">
        <div className="relative aspect-video w-full">
          <video
            ref={videoRef}
            src="/videos/howto-guide.mp4"
            poster="/videos/howto-poster.jpg"
            controls={started}
            playsInline
            preload="none"
            onPlay={() => setStarted(true)}
            onTimeUpdate={handleTimeUpdate}
            className="h-full w-full object-cover"
          />
          {!started && (
            <button
              type="button"
              onClick={() => playFrom(0, 0)}
              className="group absolute inset-0 flex flex-col items-center justify-center bg-black/45 transition hover:bg-black/35"
              aria-label={isEn ? 'Play 30-second walkthrough video' : '30초 사용법 영상 재생'}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#1C1917] bg-[#FEE500] text-[#1C1917] shadow-[4px_4px_0px_#1C1917] transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
              <span className="mt-2.5 rounded-full border border-[#FEE500]/60 bg-[#1C1917]/90 px-3.5 py-1 text-xs font-extrabold text-[#FEE500]">
                {isEn
                  ? 'Watch 30s Walkthrough (Audio KR)'
                  : '30초 실제 사용법 영상 보기 (소리 ON)'}
              </span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="paper-card-bold overflow-hidden rounded-3xl p-4 sm:p-6">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Left: Crisp 16:9 Widescreen Video Frame */}
        <div className="lg:col-span-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-[#1C1917] bg-[#141311] shadow-[4px_4px_0px_rgba(28,25,23,0.18)] dark:border-[#4A463D]">
            <video
              ref={videoRef}
              src="/videos/howto-guide.mp4"
              poster="/videos/howto-poster.jpg"
              controls={started}
              playsInline
              preload="none"
              onPlay={() => setStarted(true)}
              onTimeUpdate={handleTimeUpdate}
              className="h-full w-full object-cover"
            />
            {!started && (
              <button
                type="button"
                onClick={() => playFrom(0, 0)}
                className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/70 via-black/35 to-black/20 transition hover:from-black/60"
                aria-label={isEn ? 'Play Talk X-Ray demo video' : '톡스레이 30초 사용법 영상 재생'}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#1C1917] bg-[#FEE500] text-[#1C1917] shadow-[5px_5px_0px_#1C1917] transition-transform group-hover:scale-105">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
                <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#FEE500]/60 bg-[#1C1917]/90 px-4 py-1.5 text-xs font-extrabold text-[#FEE500] sm:text-sm">
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>
                    {isEn
                      ? 'Watch 30s Real-Screen Demo'
                      : '30초 만에 따라 하는 실제 사용법 보기'}
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Clickable 4-Step Timeline */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-[#FEE500] px-3 py-0.5 text-xs font-extrabold text-[#1C1917]">
            {isEn ? '🎬 30-Second Visual Guide' : '🎬 실제 화면 사용 가이드'}
          </span>
          <h2 className="mt-2.5 text-xl font-black tracking-tight text-[#1C1917] sm:text-2xl dark:text-[#F3EFE6]">
            {isEn
              ? 'New here? See how it works in 30 seconds'
              : '처음이라면, 30초만 보고 바로 따라 해보세요'}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] sm:text-sm dark:text-[#A39D92]">
            {isEn
              ? 'Tap any chapter below to jump straight to that step.'
              : '단계 버튼을 누르면 영상의 해당 구간으로 바로 점프해서 보여드립니다.'}
          </p>

          <div className="mt-4 space-y-2">
            {activeChapters.map((ch, idx) => {
              const isActive = started && activeIdx === idx;
              return (
                <button
                  key={ch.label}
                  type="button"
                  onClick={() => playFrom(ch.startSec, idx)}
                  className={`flex w-full items-start gap-3 rounded-2xl border-[1.5px] px-3.5 py-2.5 text-left transition ${
                    isActive
                      ? 'border-[#1C1917] bg-[#FFF9DB] shadow-[3px_3px_0px_#1C1917] dark:border-[#FEE500] dark:bg-[#292519] dark:shadow-none'
                      : 'border-[#E7E1D5] bg-[#FAF8F4] hover:border-[#1C1917] dark:border-[#333029] dark:bg-[#23211D] dark:hover:border-[#FEE500]/60'
                  }`}
                >
                  <span className="font-num mt-0.5 rounded-lg border border-[#1C1917]/20 bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#1C1917] dark:border-white/15 dark:bg-[#141311] dark:text-[#FEE500]">
                    0:{String(Math.floor(ch.startSec)).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1C1917] sm:text-sm dark:text-[#F3EFE6]">
                      {ch.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#57534E] dark:text-[#A39D92]">
                      {ch.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
