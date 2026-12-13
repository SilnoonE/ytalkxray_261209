import { FileText, Mail, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../types/chat';

export type LegalTab = 'privacy' | 'terms' | 'contact';

interface LegalModalProps {
  tab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
  lang?: Language;
}

export function LegalModal({
  tab,
  onChangeTab,
  onClose,
  lang = 'ko',
}: LegalModalProps) {
  if (!tab) return null;
  const isEn = lang === 'en';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-3xl border border-[#E7E1D5] bg-[#FAF8F4] shadow-2xl dark:border-[#333029] dark:bg-[#1C1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E7E1D5] px-5 py-4 dark:border-[#2E2C27]">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: 'privacy',
                  label: isEn ? 'Privacy Policy' : '개인정보처리방침',
                  Icon: ShieldCheck,
                },
                {
                  id: 'terms',
                  label: isEn ? 'Terms of Use' : '이용약관',
                  Icon: FileText,
                },
                {
                  id: 'contact',
                  label: isEn ? 'Contact' : '문의하기',
                  Icon: Mail,
                },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => onChangeTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                  tab === id
                    ? 'bg-[#1C1917] text-[#FAF8F4] dark:bg-[#FEE500] dark:text-[#1C1917]'
                    : 'text-[#6B655C] hover:bg-black/5 hover:text-[#1C1917] dark:text-[#A39D92] dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-[#78716C] transition hover:bg-black/5 hover:text-[#1C1917] dark:hover:bg-white/10 dark:hover:text-white"
            aria-label={isEn ? 'Close' : '닫기'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 text-xs leading-relaxed text-[#44403C] sm:text-sm dark:text-[#CFCAC0]">
          {tab === 'privacy' &&
            (isEn ? (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
                  Talk X-Ray (YTalkXray) Privacy Policy
                </h2>
                <p className="text-[#78716C] dark:text-[#9A9489]">
                  Effective Date: December 9, 2026
                </p>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    1. Zero Upload, Zero Storage (100% On-Device Processing)
                  </h3>
                  <p>
                    Talk X-Ray (https://ytalkxray.kr) operates with no backend API server or database for chat data.
                    Uploaded files (.txt, .csv, .json, .zip) or pasted chat text are parsed exclusively inside your browser&apos;s RAM and discarded immediately when you refresh or close the tab.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    2. No Accounts or Personal Identifiers
                  </h3>
                  <p>
                    No sign-up or login is required. We never collect or store names, phone numbers, chat contents, or participant identities.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    3. Analytics &amp; Advertising Cookies
                  </h3>
                  <p>
                    To keep the tool free, we use anonymized traffic analytics and may serve third-party ads such as Google AdSense.
                    You can opt out of personalized advertising anytime via{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[#B45309] underline dark:text-[#FEE500]"
                    >
                      Google Ads Settings
                    </a>
                    .
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    4. Privacy Contact
                  </h3>
                  <p>
                    Operator: Silnoon (YTalkXray) · Email:{' '}
                    <strong className="text-[#1C1917] dark:text-white">
                      dnfgocks@gmail.com
                    </strong>
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
                  톡스레이(YTalkXray) 개인정보처리방침
                </h2>
                <p className="text-[#78716C] dark:text-[#9A9489]">
                  시행일: 2026년 12월 9일
                </p>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    1. 대화 파일의 수집·전송·저장 없음 (100% 브라우저 로컬 처리)
                  </h3>
                  <p>
                    톡스레이(https://ytalkxray.kr, 이하 &quot;서비스&quot;)는 별도의 백엔드 API 서버나 데이터베이스를 운영하지 않습니다.
                    사용자가 업로드하는 대화 내보내기 파일(.txt, .csv, .json, .zip) 및 붙여넣기 텍스트는 외부 서버로 단 1바이트도 전송되지 않으며,
                    오직 사용자 기기의 웹 브라우저 메모리(RAM) 내부에서만 처리된 뒤 페이지 새로고침 또는 탭 종료 시 즉시 파기됩니다.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    2. 회원가입 및 개인 식별 정보
                  </h3>
                  <p>
                    본 서비스는 로그인이나 회원가입 없이 무료로 이용할 수 있으며, 이름·전화번호·대화 상대방 정보 등 어떠한 개인 식별 정보도 수집하거나 보관하지 않습니다.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    3. Google AdSense 광고 및 쿠키(Cookie) 사용 안내
                  </h3>
                  <p>
                    본 서비스는 무료 운영 및 유지보수를 위해 Google AdSense 등 제3자 광고 서비스를 게재할 수 있습니다.
                    Google을 포함한 제3자 광고 사업자는 사용자의 본 사이트 및 타 웹사이트 방문 기록을 바탕으로 맞춤형 광고를 제공하기 위해 쿠키를 사용할 수 있습니다.
                    사용자는{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[#B45309] underline dark:text-[#FEE500]"
                    >
                      Google 광고 설정
                    </a>
                    에서 언제든지 맞춤형 광고를 비활성화하거나 브라우저 설정을 통해 쿠키 저장을 거부할 수 있습니다.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    4. 개인정보 보호 문의
                  </h3>
                  <p>
                    개인정보 처리와 관련한 문의 사항은 아래 운영자 이메일로 연락해 주시면 신속히 답변드리겠습니다.
                    <br />
                    운영자: Silnoon (YTalkXray) · 이메일:{' '}
                    <strong className="text-[#1C1917] dark:text-white">
                      dnfgocks@gmail.com
                    </strong>
                  </p>
                </section>
              </div>
            ))}

          {tab === 'terms' &&
            (isEn ? (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
                  Talk X-Ray (YTalkXray) Terms of Use
                </h2>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    1. Purpose of Service
                  </h3>
                  <p>
                    Talk X-Ray is a free client-side utility that visualizes exported messenger chats and creates shareable summary cards directly inside your browser.
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    2. Informational &amp; Entertainment Use
                  </h3>
                  <p>
                    Reply speed, starter share, relationship score, and group badges are statistical estimates derived from timestamps and text patterns for fun and reflection. They are not definitive judgments of real-world relationships.
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    3. Respecting Others&apos; Privacy
                  </h3>
                  <p>
                    Please obtain consent before sharing chat statistics publicly, and use the built-in &ldquo;Hide Names&rdquo; toggle when posting cards on social media.
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
                  톡스레이(YTalkXray) 이용약관
                </h2>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    1. 서비스의 목적
                  </h3>
                  <p>
                    톡스레이는 사용자가 직접 보유한 메신저 대화 내보내기 파일을 브라우저 내부에서 통계적으로 시각화하고,
                    공유용 요약 이미지를 생성할 수 있도록 돕는 무료 웹 유틸리티입니다.
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    2. 분석 결과의 성격 및 면책
                  </h3>
                  <p>
                    답장 속도, 선톡 비율, 관계 온도 점수, 단톡방 칭호 등의 지표는 텍스트 타임스탬프와 패턴을 바탕으로 자동 계산된 재미·참고용 통계입니다.
                    실제 대인 관계에 대한 절대적 판단 기준이 아니며, 분석 결과의 공유 및 활용에 따른 책임은 사용자 본인에게 있습니다.
                  </p>
                </section>
                <section className="space-y-1.5">
                  <h3 className="font-bold text-[#1C1917] dark:text-[#F3EFE6]">
                    3. 타인의 권리 존중
                  </h3>
                  <p>
                    사용자는 타인의 동의 없이 개인정보나 민감한 대화 내용이 외부에 유출되지 않도록 주의해야 하며,
                    결과 이미지를 SNS에 공유할 때는 제공되는 &quot;이름 가리기(익명화)&quot; 기능을 활용하는 것을 권장합니다.
                  </p>
                </section>
              </div>
            ))}

          {tab === 'contact' && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#1C1917] dark:text-[#F3EFE6]">
                {isEn ? 'Contact & Feedback' : '운영자 문의 & 피드백'}
              </h2>
              <p>
                {isEn
                  ? 'Talk X-Ray is built and operated by an indie developer. Feel free to reach out with unsupported chat formats, metric ideas, or bug reports.'
                  : '톡스레이(YTalkXray)는 1인 개발자가 직접 제작·운영하는 무료 웹 서비스입니다. 안 읽히는 대화 파일 포맷 제보, 추가되었으면 하는 지표 제안, 버그 제보 및 제휴 문의는 아래 이메일로 보내주세요.'}
              </p>
              <div className="rounded-2xl border border-[#E7E1D5] bg-white p-4 dark:border-[#333029] dark:bg-[#23211D]">
                <div className="text-xs text-[#78716C] dark:text-[#9A9489]">
                  {isEn ? 'Maker / Developer' : '운영자 / 개발자'}
                </div>
                <div className="mt-1 text-sm font-bold text-[#1C1917] dark:text-white">
                  Silnoon (YTalkXray)
                </div>
                <div className="mt-3 text-xs text-[#78716C] dark:text-[#9A9489]">
                  {isEn ? 'Email' : '문의 이메일'}
                </div>
                <a
                  href="mailto:dnfgocks@gmail.com"
                  className="mt-1 inline-block text-sm font-bold text-[#B45309] hover:underline dark:text-[#FEE500]"
                >
                  dnfgocks@gmail.com
                </a>
                <div className="mt-3 text-xs text-[#78716C] dark:text-[#9A9489]">
                  {isEn ? 'Official Domain' : '공식 도메인'}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#44403C] dark:text-[#D6D1C7]">
                  https://ytalkxray.kr
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
