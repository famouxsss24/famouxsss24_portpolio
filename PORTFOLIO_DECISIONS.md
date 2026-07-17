# Famouxsss Portfolio — 확정 결정사항

> 이 문서는 포트폴리오 구현 시 반드시 따라야 하는 기준이다.
> 사용자가 변경을 명시하기 전까지 아래 결정을 유지한다.

## 1. 기기별 디자인

- **PC (`1024px 이상`)**: 검토한 **2번 버전**을 사용한다.
  - 기준 사이트: [syahrilarfianalmazril.vercel.app](https://syahrilarfianalmazril.vercel.app/)
  - 기준 저장소: [Arfazrll/PersonalBlog](https://github.com/Arfazrll/PersonalBlog)
  - 2번의 데스크톱 레이아웃과 애니메이션 감성을 최대한 유지한다.
- **모바일 (`1024px 미만`)**: 검토한 **1번 버전**의 모바일 디자인을 사용한다.
  - 기준 사이트: [xkintaro.com/en](https://www.xkintaro.com/en)
  - 기준 저장소: [xkintaro/kintarowwwards](https://github.com/xkintaro/kintarowwwards)
  - 모바일에서는 2번의 단순 축소판이 아니라 1번처럼 별도의 레이아웃과 인터랙션을 제공한다.
- 콘텐츠 데이터는 하나로 관리하고, 레이아웃과 애니메이션만 반응형으로 분리한다.
- 모바일에서는 불필요한 무거운 3D·데스크톱 전용 효과를 로드하지 않는다.

## 2. 시작 로딩 애니메이션

- 2번 버전의 Apple 스타일 `hello` 필기 애니메이션을 유지한다.
- 표시 문구는 **`hello`가 아니라 `Famouxsss`**로 변경한다.
- 기존 `hello`는 일반 텍스트가 아니라 SVG path이므로 문자열만 교체하지 않는다.
- `Famouxsss` 전용 SVG path를 제작해 손글씨가 그려지는 느낌과 타이밍을 보존한다.
- PC와 모바일 모두 시작 브랜딩은 `Famouxsss`로 통일한다.

## 3. 콘텐츠와 자료

- 실제 소개, 경력, 프로젝트 및 기타 문구는 사용자가 공유한 Notion 포트폴리오 내용을 기반으로 교체한다.
- 템플릿의 기존 인물 정보, 프로젝트 내용 및 이미지는 최종 결과물에 남기지 않는다.
- 사진과 프로젝트 이미지는 사용자 자료로 교체한다.

## 4. 구현 및 검증 원칙

- 데스크톱과 모바일 UI를 각각 독립적으로 검토한다.
- 고정·sticky·floating 요소와 기본 컨트롤이 서로 겹치지 않게 한다.
- 주요 화면을 데스크톱과 모바일 크기에서 스크린샷으로 확인한 뒤 완료 처리한다.
- 원본 저장소의 라이선스와 저작자 표시 조건을 최종 배포 전에 다시 확인한다.

## 5. 현재 구현 상태 (2026-07-18)

- 전환 기준은 **`1024px`**이다. PC는 PersonalBlog 기반 앱, 모바일은 Kintarowwwards 기반 정적 앱으로 자동 전환한다.
- PC 시작 로더는 `Famouxsss` 글자를 첫 획부터 순차적으로 그리는 SVG path 애니메이션으로 구현했다.
- Notion에서 확인한 이름, 학교, 전공, 프로젝트, 수상, 기술 스택, 이메일, GitHub 정보만 사용한다.
- 사용자가 제공하지 않은 GPA, 전화번호, LinkedIn, Instagram, Kaggle, WakaTime, 이력서 내용은 만들지 않는다.
- **Arduino Air-Defense Turret**와 **STM32 Real-Time Sensor Node**는 실제 이미지가 아직 없어 가짜 이미지를 넣지 않는다.
- 개인 이력서가 아직 없어 `/resume`은 검증된 학업·경력 페이지(`/experience`)로 안전하게 연결한다.
- 최종 검증 화면은 `screenshots/desktop-final.png`, `screenshots/mobile-final.png`에 저장한다.

## 한 줄 요약

**PC는 2번, 모바일은 1번, 시작 애니메이션 문구는 Apple 스타일의 `Famouxsss`.**
