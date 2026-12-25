# 톡스레이 (YTalkXray)

> **서버 전송 0% · 내 브라우저 안에서만 분석하는 카톡·글로벌 메신저 대화 X-Ray 웹 서비스 (KO / EN)**
>
> 🔗 **Live Service**: https://ytalkxray.kr

---

## 프로젝트 소개

카카오톡·WhatsApp·Telegram·LINE·Instagram DM 대화 내보내기 파일(`.txt` / `.csv` / `.json` / `.zip`)을 브라우저에 올리거나 텍스트를 붙여넣으면, **외부 서버로 단 1바이트도 전송하지 않고** 기기 메모리(RAM) 안에서만 분석해 결과를 시각화하고 1080×1920 공유 카드로 저장할 수 있는 정적 웹 서비스입니다.

- **100% 로컬 처리**: 백엔드 API 서버·DB 없음 (와이파이 끄고 비행기 모드에서도 동일하게 작동)
- **글로벌 멀티 메신저 & 모바일 원탭 최적화**:
  - 카카오톡(Windows PC `.txt`, Android/iOS `.txt`, macOS `.csv`, EUC-KR 자동 복구)
  - WhatsApp(iOS/Android `.txt` & `.zip` 브라우저 RAM 자동 해제), Telegram(`result.json`), LINE(`.txt`), Instagram DM(`message_1.json` 한글 깨짐 자동 복구)
  - 모바일 파일 앱 탐색 없이 바로 분석하는 **텍스트 붙여넣기(`Paste Chat Text`)** 지원
- **최상단 한/영(`KO / EN`) 다국어 전환**: 브라우저 언어 자동 감지 + 대시보드·분석 엔진·1080×1920 공유 카드 실시간 전환
- **핵심 & 심층 분석 지표**:
  - 수면 공백(6시간 초과)을 제외한 실제 **답장 속도 추이 & "언제부터 식었는지" 변곡점 탐지**
  - **5단계 답장 속도 분포**(`<1분`~`2~6시간`), **티키타카 대화 세션·최장 마라톤**, **평일 vs 주말 리듬**, **데이터 정제 투명성 리포트**
  - 3시간 공백 기준 **선톡 비율** 및 1:1 스타일 비교 (3분 칼답률, 애정·웃음 빈도, 연타, 새벽 비율)
  - 3인+ **단톡방 권력 서열 & 찰떡 칭호 배지** (대통령, 유령, 칼답 머신, 새벽 감성 빌런 등)
  - 24시간 대화 화력 & **요일×시간(7×24) 활동 히트맵**, 한/영 불용어 제거 최애 말투 TOP
  - **💘 대화 유형(MBTI) 궁합 진단 & 5번째 스토리 카드** (`FIBD`/`FRED` 4축 코드·궁합 점수·유형 해시태그)
  - **🔎 키워드 X-Ray** (특정 단어 직접 검색 → 발화자별 비중 + 시기별 추이 그래프)
  - **💗 애정·웃음 감정 온도 추이** (기간별 애정·하트 및 웃음 비율 듀얼 라인 차트)
  - **1080×1920 / 1080×1080 공유 카드 생성** (5종 템플릿 · 4종 테마 + 원클릭 이름 익명화)
- **낮/밤 모드 전환**: 따뜻한 종이·다이어리 감성의 낮 모드와 웜 차콜 밤 모드 지원

---

## 주요 화면 미리보기

| ☀️ 낮 모드 (종이 · 다이어리 테마) | 🌙 밤 모드 (웜 차콜 다크모드) |
| :---: | :---: |
| ![낮 모드 메인 화면](./docs/images/01_landing_day.png) | ![밤 모드 메인 화면](./docs/images/02_landing_night.png) |

| 📈 답장 속도 추이 & 식은 시점 탐지 | 🎨 1080×1920 공유 카드 스튜디오 |
| :---: | :---: |
| ![답장 온도 변화 대시보드](./docs/images/03_dashboard_cooling.png) | ![스토리 카드 스튜디오](./docs/images/04_story_studio.png) |

| 💘 v4 대화 유형(MBTI) 궁합 진단 | 🔎 v4 키워드 X-Ray (단어 검색 추이) |
| :---: | :---: |
| ![대화 유형 궁합 대시보드](./docs/images/05_v4_persona_chemistry.png) | ![키워드 X-Ray 대시보드](./docs/images/06_v4_keyword_xray.png) |

---

## 아키텍처 개요

![YTalkXray 시스템 아키텍처](./docs/images/architecture.png)

- **정적 배포 계층 (서버비 0원)**: `Gabia DNS(ytalkxray.kr)` → `Vercel Static CDN(Let's Encrypt HTTPS)`으로 Vite 정적 번들(`HTML/CSS/JS`)만 최초 1회 전달하며, 백엔드 API 서버와 DB를 두지 않습니다.
- **로컬 분석 파이프라인 (RAM 내부 처리)**: `fflate`(ZIP 로컬 해제) 및 `TextDecoder`(UTF-8/EUC-KR/Meta Mojibake 복구)로 파일을 읽은 뒤 멀티 메신저 파서와 단일 루프 `O(N)` 심층 분석 엔진을 거쳐 `ChatAnalysis` 객체를 생성합니다.
- **시각화 및 공유 계층**: `Recharts` 기반 인터랙티브 대시보드와 `HTML5 Canvas 2D` 기반 1080×1920/1080×1080 PNG 카드 렌더러(한/영 지원 + 원클릭 이름 익명화)로 결과를 즉시 출력합니다.

---

## 기술 스택

| 영역 | 기술 |
|---|---|
| Frontend | Vite 6, React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 (Class-based Day/Night 테마) |
| Local Compression | `fflate` (브라우저 RAM 내 `.zip` 자동 해제) |
| Visualization | Recharts, HTML5 Canvas 2D API |
| Testing | Vitest |
| Hosting & Domain | Vercel (Static CDN + Let's Encrypt HTTPS) + Gabia (`ytalkxray.kr`) |

---

## 공개 범위 안내 (Public Showcase · 약 30% 공개)

본 저장소는 서비스의 **제작 과정, 아키텍처 설계, 데이터 모델(TypeScript 인터페이스), 다국어·포맷 유틸, 디자인 시스템, 공용 UI 컴포넌트(전체 코드의 약 30%)**를 포트폴리오 및 기록 목적으로 공개합니다.

- **공개 (`Public`)**:
  - 전체 제작 기록 및 일자별 수정 로그 ([docs/BUILD_PROCESS.md](./docs/BUILD_PROCESS.md), [docs/CHANGELOG_2026-12-09.md](./docs/CHANGELOG_2026-12-09.md), [docs/CHANGELOG_2026-12-11.md](./docs/CHANGELOG_2026-12-11.md), [docs/CHANGELOG_2026-12-13.md](./docs/CHANGELOG_2026-12-13.md), [docs/CHANGELOG_2026-12-25.md](./docs/CHANGELOG_2026-12-25.md))
  - 데이터 모델 설계도 ([src/types/chat.ts](./src/types/chat.ts))
  - 다국어·포맷·익명화·공유 요약 유틸 ([i18n.ts](./src/lib/i18n.ts), [formatters.ts](./src/lib/formatters.ts), [shareSummary.ts](./src/lib/shareSummary.ts), [kakaoShare.ts](./src/lib/kakaoShare.ts), [analytics.ts](./src/lib/analytics.ts))
  - 낮/밤 모드 네오-에디토리얼 스타일 시스템 ([src/index.css](./src/index.css))
  - 공용 UI 컴포넌트 ([Navbar.tsx](./src/components/Navbar.tsx), [ShareModal.tsx](./src/components/ShareModal.tsx), [HowToVideoPlayer.tsx](./src/components/HowToVideoPlayer.tsx), [MakerAppsSection.tsx](./src/components/MakerAppsSection.tsx), [ExportGuideModal.tsx](./src/components/ExportGuideModal.tsx), [LegalModal.tsx](./src/components/LegalModal.tsx))
  - 빌드/배포 설정 (`package.json`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `public/og-image.png`)
- **비공개 (`Private`)**:
  - 핵심 분석 알고리즘 (`analyzer.ts`), 멀티 메신저 파서 (`parser.ts`), Canvas 카드 렌더러 (`storyCardRenderer.ts`), 데모 생성기, 메인 대시보드 및 광고/수익화 설정 파일

---

## 문서 바로가기

- 📘 **전체 제작 과정 (아이디어 발굴 → 개발 → 배포 트러블슈팅)**: [docs/BUILD_PROCESS.md](./docs/BUILD_PROCESS.md)
- 📝 **2026-12-09 업데이트 로그 (SSL 개통 · AdSense · 낮/밤 UI 리뉴얼)**: [docs/CHANGELOG_2026-12-09.md](./docs/CHANGELOG_2026-12-09.md)
- 📝 **2026-12-11 업데이트 로그 (공유 강화 · 30초 사용법 영상 · Analytics/GA4 · 구글/네이버 SEO · 교차 홍보)**: [docs/CHANGELOG_2026-12-11.md](./docs/CHANGELOG_2026-12-11.md)
- 📝 **2026-12-13 업데이트 로그 (모바일 UX 최적화 · KO/EN 다국어 · 글로벌 메신저 · 심층 분석)**: [docs/CHANGELOG_2026-12-13.md](./docs/CHANGELOG_2026-12-13.md)
- 📝 **2026-12-25 업데이트 로그 (v4 · 구글 한글 SEO 복구 · 대화 유형 MBTI 궁합 · 키워드 X-Ray · 감정 추이)**: [docs/CHANGELOG_2026-12-25.md](./docs/CHANGELOG_2026-12-25.md)
- 📄 **기술 스택 적재적소 완벽 정리 (A4 8p PDF)**: [docs/YTalkXray_기술스택_적재적소_완벽정리.pdf](./docs/YTalkXray_기술스택_적재적소_완벽정리.pdf)
