import { useEffect, useState } from 'react';
import {
  Globe,
  Laptop,
  Monitor,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import type { Language } from '../types/chat';
import { HowToVideoPlayer } from './HowToVideoPlayer';

interface ExportGuideModalProps {
  open: boolean;
  onClose: () => void;
  lang?: Language;
}

type PlatformTab = 'video' | 'mobile' | 'global' | 'windows' | 'mac';

interface GuideContent {
  steps: Array<{ title: string; desc: string }>;
  tip: string;
}

const STEPS_KO: Record<Exclude<PlatformTab, 'video'>, GuideContent> = {
  mobile: {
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
        title: '텍스트 메시지만 보내기 (.txt 또는 .zip 그대로)',
        desc: '[텍스트 메시지만 보내기]를 눌러 파일 앱이나 나와의 채팅으로 저장한 뒤 올려주세요. 압축된 .zip 파일도 자동 해제됩니다!',
      },
    ],
    tip: '아이폰은 "파일에 저장" → 브라우저에서 파일 선택, 안드로이드는 "내 파일"에서 선택하거나 대화를 복사해 [텍스트 붙여넣기]로 바로 분석할 수 있어요.',
  },
  global: {
    steps: [
      {
        title: 'WhatsApp (iOS / Android)',
        desc: '채팅방 정보 → [대화 내보내기(Export Chat)] → [미디어 제외]로 저장한 .zip 또는 _chat.txt 파일을 그대로 올리세요.',
      },
      {
        title: 'Telegram Desktop & LINE',
        desc: 'Telegram 데스크톱은 [채팅 기록 내보내기 → JSON(result.json)], LINE은 [채팅 설정 → 대화 내용 저장(.txt)] 파일을 바로 인식합니다.',
      },
      {
        title: 'Instagram DM (JSON)',
        desc: '메타 계정 센터 → [내 정보 다운로드 → JSON 형식] 안의 message_1.json을 올리면 한글 깨짐까지 자동 복구해 분석해요.',
      },
    ],
    tip: 'ZIP 압축 파일은 브라우저 RAM 안에서만 자동 해제되며, 어떤 데이터도 서버로 전송되지 않습니다.',
  },
  windows: {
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

const STEPS_EN: Record<Exclude<PlatformTab, 'video'>, GuideContent> = {
  global: {
    steps: [
      {
        title: 'WhatsApp (iOS & Android)',
        desc: 'Open chat → Contact/Group Info → [Export Chat] → [Without Media]. Upload the saved .zip or _chat.txt directly — no unzipping needed!',
      },
      {
        title: 'Telegram Desktop & LINE',
        desc: 'In Telegram Desktop, click [⋮] → [Export chat history] → choose JSON (result.json). In LINE, go to Chat Settings → [Export chat history (.txt)].',
      },
      {
        title: 'Instagram DM (JSON)',
        desc: 'In Meta Accounts Center → Download your information (JSON) → upload message_1.json. UTF-8 emojis & non-English characters are decoded automatically.',
      },
    ],
    tip: 'You can upload .zip files directly on mobile! Everything unzips locally inside your browser RAM with 0 bytes sent to any server.',
  },
  mobile: {
    steps: [
      {
        title: 'Open KakaoTalk Chatroom',
        desc: 'Open your 1:1 or group chat and tap the top-right menu (≡).',
      },
      {
        title: 'Chat Settings → Export Messages',
        desc: 'Tap the gear icon (Settings) at the bottom right, then choose [Export Messages].',
      },
      {
        title: 'Save Text Messages Only (.txt / .zip)',
        desc: 'Save to Files (iOS) or My Files (Android) and upload here — or copy & paste chat text directly.',
      },
    ],
    tip: 'On iPhone, "Save to Files" makes picking the .txt or .zip file effortless. You can also use the "Paste Chat Text" button on mobile.',
  },
  windows: {
    steps: [
      {
        title: 'Open KakaoTalk PC Chat',
        desc: 'Open the chatroom on Windows and click the top-right menu (≡).',
      },
      {
        title: 'Messages → Export Messages',
        desc: 'Click [Messages] > [Export Messages] to save the full history as a .txt file.',
      },
      {
        title: 'Drag & Drop .txt File',
        desc: 'Drop the saved KakaoTalk_xxxx.txt file onto Talk X-Ray for instant analysis.',
      },
    ],
    tip: 'Desktop exports handle multi-year chats in under a second.',
  },
  mac: {
    steps: [
      {
        title: 'Open KakaoTalk on macOS',
        desc: 'Open your chatroom and click menu (≡) → [Messages] → [Export Messages].',
      },
      {
        title: 'Save .csv Export',
        desc: 'macOS KakaoTalk exports as .csv with exact second-level timestamps.',
      },
      {
        title: 'Upload .csv Directly',
        desc: 'No conversion needed — drop the .csv file straight into Talk X-Ray.',
      },
    ],
    tip: 'Second-level timestamps in Mac CSV make reply speed metrics even sharper.',
  },
};

export function ExportGuideModal({
  open,
  onClose,
  lang = 'ko',
}: ExportGuideModalProps) {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<PlatformTab>(isEn ? 'global' : 'mobile');

  useEffect(() => {
    if (open) {
      setTab(isEn ? 'global' : 'mobile');
    }
  }, [open, isEn]);

  if (!open) return null;

  const map = isEn ? STEPS_EN : STEPS_KO;
  const current = tab === 'video' ? map.mobile : map[tab];

  const tabs = isEn
    ? ([
        { id: 'global', label: 'WhatsApp·IG', Icon: Globe },
        { id: 'mobile', label: 'Kakao Mobile', Icon: Smartphone },
        { id: 'windows', label: 'Win PC', Icon: Monitor },
        { id: 'mac', label: 'Mac CSV', Icon: Laptop },
        { id: 'video', label: '30s Video', Icon: PlayCircle },
      ] as const)
    : ([
        { id: 'mobile', label: '모바일', Icon: Smartphone },
        { id: 'global', label: '글로벌 앱', Icon: Globe },
        { id: 'windows', label: '윈도우', Icon: Monitor },
        { id: 'mac', label: '맥(Mac)', Icon: Laptop },
        { id: 'video', label: '30초 영상', Icon: PlayCircle },
      ] as const);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#1C1917] bg-[#FAF8F4] p-5 shadow-2xl sm:p-6 dark:border-[#333029] dark:bg-[#1C1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#92400E] dark:bg-[#FEE500]/15 dark:text-[#FEE500]">
              {isEn ? '30-Second Quick Guide' : '30초 초간단 안내'}
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
              {isEn ? 'How to Export Your Chat' : '대화 내보내기 방법'}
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

        <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#EFECE4] p-1.5 sm:grid-cols-5 dark:bg-[#262420]">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition sm:text-xs ${
                tab === id
                  ? 'bg-[#1C1917] text-[#FAF8F4] dark:bg-[#FEE500] dark:text-[#1C1917]'
                  : 'text-[#6B655C] hover:text-[#1C1917] dark:text-[#A39D92] dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        {tab === 'video' ? (
          <div className="mt-5 space-y-3">
            <HowToVideoPlayer compact lang={lang} />
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39D92]">
              {isEn ? (
                <>
                  Export your chat as <code>.txt</code>, <code>.zip</code>,{' '}
                  <code>.csv</code>, or <code>.json</code> and drop it here — analysis finishes in under a second locally.
                </>
              ) : (
                <>
                  대화방에서 저장한 <code>.txt</code>, <code>.zip</code>,{' '}
                  <code>.csv</code>, <code>.json</code> 파일을 그대로 올려주시면 1초 만에 분석됩니다.
                </>
              )}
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
            <span>
              {isEn
                ? '100% Private — Never uploaded to any server'
                : '안심하세요! 서버로 절대 전송되지 않습니다'}
            </span>
          </div>
          <p className="mt-1 opacity-85">{current.tip}</p>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-2xl bg-[#1C1917] py-3 text-sm font-bold text-[#FAF8F4] transition hover:bg-[#332E2A] dark:bg-[#FEE500] dark:text-[#1C1917] dark:hover:bg-[#ffeb3b]"
        >
          {isEn ? 'Got it, let’s analyze!' : '확인했어요, 대화 올려볼게요'}
        </button>
      </div>
    </div>
  );
}
