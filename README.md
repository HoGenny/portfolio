<picture><source media="(prefers-color-scheme: dark)" srcset="docs/cover-dark.webp" /><img src="docs/cover-light.webp" width="100%" alt="Portfolio: 연구와 프로젝트를 한곳에 모은 개인 사이트. 데스크톱 홈, 연구 데모, 프로젝트 목록, 모바일 홈 화면" /></picture>

**연구 경험, 논문, 프로젝트를 한곳에 모아 둔 개인 포트폴리오 사이트입니다.**

> 2025.12 ~ 현재 · 개인 프로젝트

템플릿이나 블로그 플랫폼으로는 프로젝트마다 다른 고민과 해결 과정을 원하는 형태로 담기 어려워 직접 만들었습니다. 2026년 12월에 연구실 생활을 시작하면서 연구가 가장 먼저 보이도록 디자인을 새로 짰습니다. 콘텐츠는 MDX 파일과 TypeScript 데이터로 관리하고, Vite 기반 SPA로 가볍게 동작합니다.

[사이트 보기](https://singular-clafoutis-fd1e7b.netlify.app/)

## 주요 기능

- **한 페이지 구성:** 연구 → 논문 → 프로젝트 → 이력 → 연락처 순서로 이어집니다. 첫 화면을 지나면 위에 섹션 메뉴가 떠오르고, 지금 보고 있는 섹션이 표시됩니다.
- **포스핀 시뮬레이션 패널:** 연구 섹션에서 전극 수 슬라이더(60 ~ 2,000개)를 움직이면 보행 장면이 빛 점으로 바뀝니다. 사람·기둥 같은 핵심 객체와 길의 경계 같은 구조 정보를 다른 색으로 구분해, 점이 적을 때 무엇을 남겨야 하는지 보여 줍니다.
- **프로젝트 카드와 상세 시트:** 대표 프로젝트는 배너가 있는 큰 카드로, 나머지는 한 줄 목록으로 보여 주고, 덜 중요한 프로젝트는 '더보기' 안에 둡니다. 누르면 페이지를 옮기지 않고 오른쪽에서 상세 시트가 열립니다.
- **MDX 케이스 스터디:** 프로젝트 상세는 `case-study.mdx`로 쓰고(GFM 표, 코드 하이라이팅 지원), 시트를 열 때 불러옵니다. 기간, 역할, 태그, 정렬 순서, 대표·더보기·숨김 여부는 `meta.ts`로 관리합니다.
- **프로필 데이터 한곳 관리:** 연구, 논문, 소식, 경력, 학력, 기술 정보는 `src/content/profile.ts` 하나에서 관리합니다. 이력서가 바뀌면 이 파일과 `public/resume.pdf`만 바꾸면 사이트 전체에 반영됩니다.
- **접근성:** 운영체제의 '동작 줄이기' 설정을 켜면 애니메이션이 꺼지고, 시뮬레이션 캔버스에는 지금 보이는 내용을 설명하는 대체 텍스트를 붙였습니다.

## 기술 스택

| 구분 | 사용 기술 |
| :--- | :--- |
| 프레임워크 | React 19, TypeScript 5 |
| 빌드 | Vite 7 |
| 스타일 | Tailwind CSS 4, 직접 작성한 CSS |
| 애니메이션 | Motion |
| 콘텐츠 | MDX 3 (remark-gfm, rehype-highlight) |
| UI | Radix UI Dialog |
| 라우팅 | React Router 7 |
| 코드 품질 | ESLint |
| 배포 | Netlify |

## 실행 방법

```bash
git clone https://github.com/HoGenny/portfolio.git
cd portfolio
npm install
npm run dev
```

## 프로젝트 추가하기

1. `src/content/projects/<slug>/` 폴더를 만들고 `meta.ts`와 `case-study.mdx`를 넣습니다.
2. 표지 이미지는 `public/projects/<slug>.webp`에 둡니다 (1902×827).
3. `meta.ts`의 `order`로 순서를, `featured`로 큰 카드 여부를, `more`로 '더보기' 안에 둘지를 정합니다. `hidden: true`면 파일은 남기고 목록에서만 숨깁니다.

## 폴더 구조

```text
src/
├── main.tsx             # 진입점
├── app/                 # 앱 셸과 라우터
├── content/             # 콘텐츠 데이터
│   ├── profile.ts       # 프로필·연구·논문·소식·경력·학력·기술
│   └── projects/        # 프로젝트별 폴더 (meta.ts + case-study.mdx)
├── features/projects/   # 프로젝트 모델, 불러오기, 기술 이름 표기
├── pages/V2/            # 페이지와 섹션
│   ├── V2Page.tsx       # 히어로·연구·논문·프로젝트·이력·연락처
│   ├── Projects.tsx     # 프로젝트 카드, 목록, 상세 시트
│   ├── PhosphenePanel.tsx  # 포스핀 시뮬레이션 패널
│   ├── motion.tsx       # 등장 애니메이션 컴포넌트
│   └── v2.css           # 페이지 스타일
└── shared/
    ├── layout/          # 사이트 껍데기, 현재 섹션 감지
    └── styles/          # 전역 스타일
```

## 참고

- 이메일: tyui3024@gachon.ac.kr
- Copyright © 2025–2026 HoGenny. All rights reserved.
