import { BookOpen, Globe, Moon, RotateCcw, Share2, Sun } from 'lucide-react';
import type { Language } from '../types/chat';

interface NavbarProps {
  hasData: boolean;
  isDark: boolean;
  lang: Language;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onReset: () => void;
  onOpenGuide: () => void;
  onOpenShare: () => void;
}

export function Navbar({
  hasData,
  isDark,
  lang,
  onToggleLang,
  onToggleTheme,
  onReset,
  onOpenGuide,
  onOpenShare,
}: NavbarProps) {
  const isEn = lang === 'en';

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1C1917] bg-[#F3EFE6]/95 backdrop-blur-md transition-colors dark:border-[#2E2C26] dark:bg-[#141311]/95">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        <button
          onClick={onReset}
          className="group flex min-w-0 shrink-0 items-center gap-2 text-left focus:outline-none sm:gap-2.5"
          aria-label={isEn ? 'Go to Talk X-Ray home' : '톡스레이 홈으로 이동'}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#1C1917] bg-[#FEE500] text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition-transform group-hover:-rotate-3 sm:h-9 sm:w-9 dark:border-[#FEE500]/40 dark:shadow-none">
            <svg viewBox="0 0 32 32" className="h-4.5 w-4.5 sm:h-5 sm:w-5" fill="none">
              <path
                d="M16 4C8.8 4 3 8.6 3 14.3C3 17.8 5.3 20.9 8.8 22.7L7.5 27.3C7.4 27.7 7.8 28 8.1 27.8L13.4 24.3C14.2 24.5 15.1 24.6 16 24.6C23.2 24.6 29 20 29 14.3C29 8.6 23.2 4 16 4Z"
                fill="#1C1917"
              />
              <path
                d="M9 14.3H12.5L14 10.8L16.8 17.8L18.7 13.1L20 14.3H23"
                stroke="#FEE500"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="text-[15px] font-extrabold tracking-tight text-[#1C1917] sm:text-base dark:text-[#F3EFE6]">
              {isEn ? 'Talk X-Ray' : '톡스레이'}
            </span>
            <span className="font-num ml-1.5 hidden text-xs font-medium text-[#8C8478] md:inline dark:text-[#8E887D]">
              ytalkxray.kr
            </span>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Top-level Language Switcher (KO / EN) */}
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1C1917] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#FFF9DB] sm:px-3 sm:text-xs dark:border-[#4A463D] dark:bg-[#23211D] dark:text-[#FEE500] dark:shadow-none dark:hover:border-[#FEE500]/60"
            aria-label={isEn ? 'Switch language to Korean' : '영어로 언어 변경'}
            title={isEn ? '한국어로 전환' : 'Switch to English'}
          >
            <Globe className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FEE500]" />
            <span className="font-num tracking-tight">
              {isEn ? 'EN · 한' : '한 · EN'}
            </span>
          </button>

          {/* Prominent Homepage Share CTA */}
          <button
            onClick={onOpenShare}
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1C1917] bg-[#FEE500] px-2.5 py-1.5 text-[11px] font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#ffea2b] sm:gap-1.5 sm:px-3 sm:text-xs dark:border-[#FEE500]/60 dark:shadow-none"
            aria-label={isEn ? 'Share Talk X-Ray' : '톡스레이 홈페이지 공유하기'}
            title={isEn ? 'Share site with friends' : '친구·단톡방에 홈페이지 공유하기'}
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isEn ? 'Share' : '홈페이지 공유'}
            </span>
            <span className="sm:hidden">{isEn ? 'Share' : '공유'}</span>
          </button>

          {/* Day / Night Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1C1917] bg-white px-2 py-1.5 text-xs font-bold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 sm:gap-1.5 sm:px-3 dark:border-[#4A463D] dark:bg-[#23211D] dark:text-[#E7E2D8] dark:shadow-none dark:hover:border-[#FEE500]/60"
            aria-label={
              isEn
                ? isDark
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
                : isDark
                ? '낮 모드로 전환'
                : '밤 모드로 전환'
            }
            title={
              isEn
                ? isDark
                  ? 'Light mode'
                  : 'Dark mode'
                : isDark
                ? '낮 모드로 전환'
                : '밤 모드로 전환'
            }
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FEE500]" />
                <span className="hidden sm:inline">
                  {isEn ? 'Light' : '낮 모드'}
                </span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#57534E]" />
                <span className="hidden sm:inline">
                  {isEn ? 'Dark' : '밤 모드'}
                </span>
              </>
            )}
          </button>

          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1C1917] bg-white px-2 py-1.5 text-[11px] font-bold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#FFF9DB] sm:gap-1.5 sm:px-3 sm:text-xs dark:border-[#4A463D] dark:bg-[#23211D] dark:text-[#D6D1C7] dark:shadow-none dark:hover:bg-[#2C2A24]"
            aria-label={isEn ? 'How to export chat' : '내보내기 방법'}
          >
            <BookOpen className="h-3.5 w-3.5 text-[#B45309] dark:text-[#FEE500]" />
            <span className="hidden sm:inline">
              {isEn ? 'How to Export' : '내보내기 방법'}
            </span>
          </button>

          {hasData && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full bg-[#1C1917] px-2.5 py-1.5 text-[11px] font-bold text-[#FAF8F4] transition hover:bg-[#332E2A] sm:gap-1.5 sm:px-3.5 sm:text-xs dark:bg-[#FEE500] dark:text-[#1C1917] dark:hover:bg-[#ffeb3b]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {isEn ? 'New Chat' : '새 대화'}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
