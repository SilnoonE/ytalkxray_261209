# 2026-12-11 업데이트 로그 (Changelog)

> 2026-12-09 초기 공개 및 낮/밤 UI 리뉴얼 이후, 실제 사용자 전환율·바이럴 확산·검색 노출·운영 분석을 위해 진행한 2차 업데이트 기록입니다.

---

## 1. 바이럴 공유 시스템 2단 강화 + `1200×630` OG 썸네일

기존에는 분석 완료 후 1080×1920 카드 이미지 저장만 가능했으나, **홈페이지 자체 추천**과 **단톡방 텍스트 요약 공유**까지 자연스럽게 이어지도록 공유 동선을 전면 보강했습니다.

### 링크 공유 미리보기 썸네일 (`public/og-image.png`)
![YTalkXray OG 썸네일](./images/og-image.png)

- 카카오톡·X·스레드 등에 `https://ytalkxray.kr` 링크를 붙여넣을 때 시선을 끄는 `1200×630px` 전용 다이어리 미리보기 카드를 제작해 `og:image` / `twitter:image` 메타태그에 연결했습니다.

### 홈페이지 공유 + 분석 결과 텍스트 요약 공유 (`Navbar.tsx`, `ShareModal.tsx`, `shareSummary.ts`, `kakaoShare.ts`)
- **상단 고정바(`Navbar`) `홈페이지 공유` 버튼**: 스크롤 위치와 무관하게 언제든 친구·단톡방에 사이트 링크와 추천 멘트를 바로 보낼 수 있도록 노란 포인트 CTA 배치.
- **대시보드 상단 & 카드 스튜디오 `결과 정보 공유`**:
  - `1:1 대화` 모드(관계 온도·답장 속도·선톡 비율·식은 시점)와 `단톡방` 모드(TOP 3 권력 서열·찰떡 칭호·조용한 회원)에 맞춰 카톡에 바로 붙여넣기 좋은 이모지 요약 텍스트를 자동 생성.
  - **개인정보 안전장치**: 대시보드의 `이름 가리기(김**)` 익명화 상태를 그대로 반영하며, **대화 원문은 단 1글자도 포함하지 않음**.
- **카카오 JS SDK v2 커스텀 피드 카드 연동 + 안전 폴백**:
  - `VITE_KAKAO_JS_KEY` 설정 시 카카오 커스텀 피드 카드로 즉시 전송하고, 미설정/미지원 환경에서는 `navigator.share` 및 클립보드 복사로 매끄럽게 폴백되도록 구현.

---

## 2. 홈페이지 전용 16:9 '30초 실제 사용 감성' 가이드 영상 제작 및 배치

글로만 된 내보내기 안내에서 이탈하는 신규 방문자를 위해, **카톡 내보내기 → 파일 드래그 & 1초 로컬 분석 → 식은 시점·선톡 확인 → 익명화 & 카드·카톡 공유** 흐름을 16:9 와이드 영상으로 직접 제작해 탑재했습니다.

- **초경량 웹 최적화**: `1280×720`, 32초, H.264 `+faststart` 스트리밍 최적화 (**1.55 MB**), `preload="none"` + 포스터 썸네일로 초기 페이지 로딩 속도 영향 0ms.
- **배치 위치 2곳 (`HowToVideoPlayer.tsx`, `ExportGuideModal.tsx`)**:
  1. **랜딩 페이지 히어로 바로 아래**: 16:9 플레이어 + **4단계 클릭 챕터 점프**(버튼 클릭 시 해당 구간으로 즉시 이동 재생).
  2. **상단 `내보내기 방법` 모달 첫 탭 (`30초 영상`)**: 모달을 열자마자 영상 또는 플랫폼별 글 안내 선택 가능.
- **배포 트러블슈팅**: `.vercelignore`의 기존 `*.mp4` 규칙이 `public/videos/howto-guide.mp4`까지 제외할 뻔한 문제를 배포 전 사전 발견해 루트 전용(`/*.mp4`)으로 수정.

---

## 3. 프라이버시 유지형 방문자·행동 분석 연동 (Vercel Web Analytics + GA4)

- **Vercel Web Analytics (Hobby 무료, 쿠키 없음)**: `@vercel/analytics` 연동 및 대시보드 활성화 → 실시간·일간 방문자 수, 유입 경로(`Referrers`), 기기 비율 집계 시작 (`/_vercel/insights/view` 200 OK 확인).
- **Google Analytics 4 (익명 버튼 이벤트만 분리 수집)**:
  - **서버 전송 0% 원칙 유지**: 카톡 대화 원문·참여자 이름·파일명은 절대 전송하지 않고, 익명 액션 카운트만 집계 (`chat_file_analyzed`, `demo_loaded`, `howto_video_play`, `story_card_export`, `share_action`, `cross_promo_click` 등).

---

## 4. 검색엔진(SEO) 공식 등록 — Google & Naver

- `public/robots.txt`에 `Sitemap: https://ytalkxray.kr/sitemap.xml` 명시 및 `public/sitemap.xml` `lastmod` 갱신.
- **Google Search Console**: HTML 태그 + GA4 소유권 확인 완료, `sitemap.xml` 제출 **`성공`**.
- **네이버 서치어드바이저**: HTML 태그 소유확인 완료, `sitemap.xml` 제출, 웹 페이지 수집 요청, `robots.txt` 수집(`HTTP 200`) 확인 완료.

---

## 5. 만든 사람의 다른 무료 앱 · 서비스 교차 홍보 섹션 (`MakerAppsSection.tsx`)

- 외부 웹 광고 심사 대기 중에도 트래픽이 선순환될 수 있도록, 같은 개발자(Silnoon)가 운영 중인 기존 Google Play 앱·웹 서비스 3종(`연애 성격 테스트`, `이름공방`, `주식매매노트`) 교차 홍보 카드를 랜딩 페이지와 대시보드 하단에 추가.
- 낮/밤 모드 완벽 대응 및 GA4 `cross_promo_click` 이벤트 추적 연동.

---

## 6. 검증 결과

- `Vitest` 단위 테스트 **7/7 통과** (익명화 1:1·단톡방 공유 요약 텍스트 생성 검증 테스트 추가)
- `tsc -b && vite build` 프로덕션 빌드 무오류 통과
- 라이브 도메인(`https://ytalkxray.kr`) 전 기능 QA 통과 (앱 콘솔 에러 0건 · `/_vercel/insights/view` 200 · `/og-image.png` 200 · `/videos/howto-guide.mp4` 206 스트리밍 정상)
