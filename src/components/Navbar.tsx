import { BookOpen, Moon, RotateCcw, Share2, Sun } from 'lucide-react';

interface NavbarProps {
  hasData: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onReset: () => void;
  onOpenGuide: () => void;
  onOpenShare: () => void;
}

export function Navbar({
  hasData,
  isDark,
  onToggleTheme,
  onReset,
  onOpenGuide,
  onOpenShare,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1C1917] bg-[#F3EFE6]/95 backdrop-blur-md transition-colors dark:border-[#2E2C26] dark:bg-[#141311]/95">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={onReset}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="톡스레이 홈으로 이동"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1C1917] bg-[#FEE500] text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition-transform group-hover:-rotate-3 dark:border-[#FEE500]/40 dark:shadow-none">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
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
            <span className="text-base font-extrabold tracking-tight text-[#1C1917] dark:text-[#F3EFE6]">
              톡스레이
            </span>
            <span className="font-num ml-1.5 text-xs font-medium text-[#8C8478] dark:text-[#8E887D]">
              ytalkxray.kr
            </span>
          </div>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Prominent Homepage Share CTA */}
          <button
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-[#FEE500] px-3 py-1.5 text-xs font-extrabold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#ffea2b] dark:border-[#FEE500]/60 dark:shadow-none"
            aria-label="톡스레이 홈페이지 공유하기"
            title="친구·단톡방에 홈페이지 공유하기"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">홈페이지 공유</span>
            <span className="sm:hidden">공유</span>
          </button>

          {/* Day / Night Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-white px-3 py-1.5 text-xs font-bold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 dark:border-[#4A463D] dark:bg-[#23211D] dark:text-[#E7E2D8] dark:shadow-none dark:hover:border-[#FEE500]/60"
            aria-label={isDark ? '낮 모드로 전환' : '밤 모드로 전환'}
            title={isDark ? '낮 모드로 전환' : '밤 모드로 전환'}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FEE500]" />
                <span>낮 모드</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#57534E]" />
                <span>밤 모드</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-white px-3 py-1.5 text-xs font-bold text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition hover:-translate-y-0.5 hover:bg-[#FFF9DB] dark:border-[#4A463D] dark:bg-[#23211D] dark:text-[#D6D1C7] dark:shadow-none dark:hover:bg-[#2C2A24]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#B45309] dark:text-[#FEE500]" />
            <span className="hidden sm:inline">내보내기 방법</span>
            <span className="sm:hidden">방법</span>
          </button>

          {hasData && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-1.5 text-xs font-bold text-[#FAF8F4] transition hover:bg-[#332E2A] dark:bg-[#FEE500] dark:text-[#1C1917] dark:hover:bg-[#ffeb3b]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>새 대화</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
