import { useState } from 'react';
import { Monitor, PlayCircle, Smartphone, X, Laptop, ShieldCheck } from 'lucide-react';
import { HowToVideoPlayer } from './HowToVideoPlayer';

interface ExportGuideModalProps {
  open: boolean;
  onClose: () => void;
}

type PlatformTab = 'video' | 'mobile' | 'windows' | 'mac';

const STEPS: Record<
  Exclude<PlatformTab, 'video'>,
  {
    label: string;
    steps: Array<{ title: string; desc: string }>;
    tip: string;
  }
> = {
  mobile: {
    label: '아이폰 · 안드로이드',
    steps: [
      {
        title: '분석할 카톡 대화방 열기',
        desc: '1:1 썸·연인 대화방이나 단톡방에 들어가 우측 상단 메뉴(≡)를 눌러주세요.',
      },
      {
        title: '채팅방 설정 → 대화 내용 내보내기',
        desc: '우측 하단 톱니바퀴(설정) 아이콘을 누른 뒤 [대화 내용 내보내기]를 선택하세요.',
      },
      {
        title: '텍스트 메시지만 보내기 선택',
        desc: '[텍스트 메시지만 보내기]를 눌러 파일 앱이나 나와의 채팅으로 저장한 뒤 .txt 파일을 올려주세요.',
      },
    ],
    tip: '아이폰은 "파일에 저장", 안드로이드는 "내 파일"이나 "나와의 채팅"으로 보내두면 바로 올릴 수 있어요.',
  },
  windows: {
    label: '윈도우 PC 카톡',
    steps: [
      {
        title: 'PC 카카오톡 대화방 열기',
        desc: '분석하고 싶은 채팅방을 열고 우측 상단 메뉴(≡)를 클릭하세요.',
      },
      {
        title: '대화 내용 → 대화 내보내기',
        desc: '메뉴에서 [대화 내용] > [대화 내보내기]를 클릭하면 바로 저장 창이 열립니다.',
      },
      {
        title: '.txt 파일 끌어다 놓기',
        desc: '저장된 KakaoTalk_xxxx.txt 파일을 톡스레이 화면에 그대로 드래그하면 끝이에요!',
      },
    ],
    tip: 'PC 버전은 1년 넘게 쌓인 긴 대화도 1초 만에 통째로 뽑혀서 제일 편해요.',
  },
  mac: {
    label: '맥(Mac) 카톡',
    steps: [
      {
        title: 'Mac 카카오톡 대화방 열기',
        desc: '채팅방을 열고 우측 상단 메뉴(≡) → [대화 내용] → [대화 내보내기]를 누르세요.',
      },
      {
        title: '.csv 파일 저장',
        desc: '맥 카톡은 기본으로 .csv 파일로 저장됩니다. 톡스레이는 Mac CSV 포맷도 바로 읽어요.',
      },
      {
        title: '.csv 파일 그대로 업로드',
        desc: '변환할 필요 없이 저장된 .csv 파일을 그대로 올려주시면 됩니다.',
      },
    ],
    tip: '맥 카톡 CSV는 초(second) 단위 시간까지 기록되어 있어서 답장 속도 분석이 더 정밀해요.',
  },
};

export function ExportGuideModal({ open, onClose }: ExportGuideModalProps) {
  const [tab, setTab] = useState<PlatformTab>('video');

  if (!open) return null;

  const current = tab === 'video' ? STEPS.mobile : STEPS[tab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#1C1917] bg-[#FAF8F4] p-6 shadow-2xl dark:border-[#333029] dark:bg-[#1C1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#92400E] dark:bg-[#FEE500]/15 dark:text-[#FEE500]">
              30초 초간단 안내
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
              카톡 대화 내보내기 방법
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#78716C] transition hover:bg-black/5 hover:text-[#1C1917] dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-1.5 rounded-2xl bg-[#EFECE4] p-1.5 dark:bg-[#262420]">
          {(
            [
              { id: 'video', label: '30초 영상', Icon: PlayCircle },
              { id: 'mobile', label: '모바일', Icon: Smartphone },
              { id: 'windows', label: '윈도우', Icon: Monitor },
              { id: 'mac', label: '맥(Mac)', Icon: Laptop },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition sm:gap-1.5 sm:text-xs ${
                tab === id
                  ? 'bg-[#1C1917] text-[#FAF8F4] dark:bg-[#FEE500] dark:text-[#1C1917]'
                  : 'text-[#6B655C] hover:text-[#1C1917] dark:text-[#A39D92] dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {tab === 'video' ? (
          <div className="mt-5 space-y-3">
            <HowToVideoPlayer compact />
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39D92]">
              카톡 대화방 <strong>메뉴(≡) → 설정 → 대화 내용 내보내기</strong>로 저장한 <code>.txt</code> 또는 <code>.csv</code> 파일을 그대로 끌어다 놓으면 1초 만에 분석됩니다.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-2.5">
            {current.steps.map((s, idx) => (
              <div
                key={s.title}
                className="flex gap-3.5 rounded-2xl border border-[#E7E1D5] bg-white p-4 dark:border-[#2F2D27] dark:bg-[#23211D]"
              >
                <div className="font-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FEE500] text-sm font-bold text-[#1C1917]">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E] dark:text-[#A39D92]">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-500/25 dark:bg-emerald-950/40 dark:text-emerald-200">
          <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>안심하세요! 서버로 절대 전송되지 않습니다</span>
          </div>
          <p className="mt-1 opacity-85">{current.tip}</p>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-2xl bg-[#1C1917] py-3 text-sm font-bold text-[#FAF8F4] transition hover:bg-[#332E2A] dark:bg-[#FEE500] dark:text-[#1C1917] dark:hover:bg-[#ffeb3b]"
        >
          확인했어요, 대화 올려볼게요
        </button>
      </div>
    </div>
  );
}
