# 톡스레이 (YTalkXray)

> **서버 전송 0% · 내 브라우저 안에서만 분석하는 카카오톡 대화 관계·썸·단톡방 X-Ray 웹 서비스**
>
> 🔗 **Live Service**: https://ytalkxray.kr

---

## 프로젝트 소개

카카오톡 대화 내보내기 파일(`.txt` / `.csv`)을 브라우저에 올리면, **외부 서버로 단 1바이트도 전송하지 않고** 기기 메모리(RAM) 안에서만 분석해 결과를 시각화하고 1080×1920 공유 카드로 저장할 수 있는 정적 웹 서비스입니다.

- **100% 로컬 처리**: 백엔드 API 서버·DB 없음 (와이파이 끄고 비행기 모드에서도 동일하게 작동)
- **전 플랫폼 카톡 내보내기 지원**: Windows PC(`.txt`), Android/iOS 모바일(`.txt`), macOS(`.csv`), 구버전 EUC-KR 인코딩 자동 복구
- **핵심 분석 지표**:
  - 수면 공백(6시간 초과)을 제외한 실제 **답장 속도 추이 & "언제부터 식었는지" 변곡점 탐지**
  - 3시간 공백 기준 **선톡 비율** 및 1:1 스타일 비교 (3분 칼답률, 애정·웃음 빈도, 연타, 새벽 비율)
  - 3인+ **단톡방 권력 서열 & 찰떡 칭호 배지** (대통령, 유령, 칼답 머신, 새벽 감성 빌런 등)
  - 24시간 대화 화력 & **요일×시간(7×24) 활동 히트맵**, 불용어 제거 최애 말투 TOP
  - **1080×1920 / 1080×1080 공유 카드 생성** (4종 테마 + 원클릭 이름 익명화)
- **낮/밤 모드 전환**: 따뜻한 종이·다이어리 감성의 낮 모드와 웜 차콜 밤 모드 지원

---

## 주요 화면 미리보기

| ☀️ 낮 모드 (종이 · 다이어리 테마) | 🌙 밤 모드 (웜 차콜 다크모드) |
| :---: | :---: |
| ![낮 모드 메인 화면](./docs/images/01_landing_day.png) | ![밤 모드 메인 화면](./docs/images/02_landing_night.png) |

| 📈 답장 속도 추이 & 식은 시점 탐지 | 🎨 1080×1920 공유 카드 스튜디오 |
| :---: | :---: |
| ![답장 온도 변화 대시보드](./docs/images/03_dashboard_cooling.png) | ![스토리 카드 스튜디오](./docs/images/04_story_studio.png) |

---

## 아키텍처 개요

![YTalkXray 시스템 아키텍처](./docs/images/architecture.png)

- **정적 배포 계층 (서버비 0원)**: `Gabia DNS(ytalkxray.kr)` → `Vercel Static CDN(Let's Encrypt HTTPS)`으로 Vite 정적 번들(`HTML/CSS/JS`)만 최초 1회 전달하며, 백엔드 API 서버와 DB를 두지 않습니다.
- **로컬 분석 파이프라인 (RAM 내부 처리)**: `FileReader`로 파일을 읽은 뒤 멀티 포맷 파서(PC·모바일·Mac + EUC-KR 자동 복구)와 단일 루프 `O(N)` 분석 엔진을 거쳐 `ChatAnalysis` 객체를 생성합니다.
- **시각화 및 공유 계층**: `Recharts` 기반 인터랙티브 대시보드와 `HTML5 Canvas 2D` 기반 1080×1920/1080×1080 PNG 카드 렌더러(원클릭 이름 익명화 포함)로 결과를 즉시 출력합니다.

---

## 기술 스택

| 영역 | 기술 |
|---|---|
| Frontend | Vite 6, React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 (Class-based Day/Night 테마) |
| Visualization | Recharts, HTML5 Canvas 2D API |
| Testing | Vitest |
| Hosting & Domain | Vercel (Static CDN + Let's Encrypt HTTPS) + Gabia (`ytalkxray.kr`) |

---

## 공개 범위 안내 (Public Showcase · 약 30% 공개)

본 저장소는 서비스의 **제작 과정, 아키텍처 설계, 데이터 모델(TypeScript 인터페이스), 디자인 시스템, 공용 UI 컴포넌트(전체 코드의 약 30%)**를 포트폴리오 및 기록 목적으로 공개합니다.

- **공개 (`Public`)**:
  - 전체 제작 기록 및 일자별 수정 로그 ([docs/BUILD_PROCESS.md](./docs/BUILD_PROCESS.md), [docs/CHANGELOG_2026-12-09.md](./docs/CHANGELOG_2026-12-09.md), [docs/CHANGELOG_2026-12-11.md](./docs/CHANGELOG_2026-12-11.md))
  - 데이터 모델 설계도 ([src/types/chat.ts](./src/types/chat.ts))
  - 포맷·익명화·공유 요약 유틸 ([formatters.ts](./src/lib/formatters.ts), [shareSummary.ts](./src/lib/shareSummary.ts), [kakaoShare.ts](./src/lib/kakaoShare.ts), [analytics.ts](./src/lib/analytics.ts))
  - 낮/밤 모드 네오-에디토리얼 스타일 시스템 ([src/index.css](./src/index.css))
  - 공용 UI 컴포넌트 ([Navbar.tsx](./src/components/Navbar.tsx), [ShareModal.tsx](./src/components/ShareModal.tsx), [HowToVideoPlayer.tsx](./src/components/HowToVideoPlayer.tsx), [MakerAppsSection.tsx](./src/components/MakerAppsSection.tsx), [ExportGuideModal.tsx](./src/components/ExportGuideModal.tsx), [LegalModal.tsx](./src/components/LegalModal.tsx))
  - 빌드/배포 설정 (`package.json`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `public/og-image.png`)
- **비공개 (`Private`)**:
  - 핵심 분석 알고리즘 (`analyzer.ts`), 멀티 포맷 정규식 파서 (`parser.ts`), Canvas 카드 렌더러 (`storyCardRenderer.ts`), 메인 대시보드 및 광고/수익화 설정 파일

---

## 문서 바로가기

- 📘 **전체 제작 과정 (아이디어 발굴 → 개발 → 배포 트러블슈팅)**: [docs/BUILD_PROCESS.md](./docs/BUILD_PROCESS.md)
- 📝 **2026-12-09 업데이트 로그 (SSL 개통 · AdSense · 낮/밤 UI 리뉴얼)**: [docs/CHANGELOG_2026-12-09.md](./docs/CHANGELOG_2026-12-09.md)
- 📝 **2026-12-11 업데이트 로그 (공유 강화 · 30초 사용법 영상 · Analytics/GA4 · 구글/네이버 SEO · 교차 홍보)**: [docs/CHANGELOG_2026-12-11.md](./docs/CHANGELOG_2026-12-11.md)
- 📄 **기술 스택 적재적소 완벽 정리 (A4 8p PDF)**: [docs/YTalkXray_기술스택_적재적소_완벽정리.pdf](./docs/YTalkXray_기술스택_적재적소_완벽정리.pdf)
