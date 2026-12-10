<picture><source media="(prefers-color-scheme: dark)" srcset="docs/cover-dark.webp" /><img src="docs/cover-light.webp" width="100%" alt="Portfolio: 연구와 프로젝트를 한곳에 모은 개인 사이트. 첫 화면, 연구 소개 포스핀 패널, 모바일 화면" /></picture>

**연구 경험, 논문, 프로젝트를 한곳에 모아 둔 개인 포트폴리오 사이트입니다.**

> 2025.12 ~ · 개인 프로젝트

템플릿이나 블로그 플랫폼으로는 프로젝트마다 다른 고민과 해결 과정을 원하는 형태로 담기 어려워 직접 만들었습니다. 콘텐츠는 MDX 파일과 TypeScript 데이터로 관리하고 Git으로 버전을 관리하며, 불필요한 스크립트 없이 가볍게 동작하도록 Vite 기반 SPA로 구성했습니다.

[사이트 보기](https://singular-clafoutis-fd1e7b.netlify.app/)

## 주요 기능

- **macOS 스타일 Dock 내비게이션:** 아이콘에 마우스를 올리면 부드럽게 커지는 Dock으로 메뉴를 이동합니다.
- **MDX 케이스 스터디:** 프로젝트 상세를 `case-study.mdx`로 쓰고, 문서 안에 React 컴포넌트·그래프·코드 블록을 바로 넣을 수 있습니다. 기간, 태그, 역할 같은 정보는 `meta.ts`로 관리합니다.
- **프로젝트 상세 모달:** 페이지를 옮기지 않고 모달로 상세 내용을 엽니다. `/projects/:slug` 주소로 모달을 공유할 수 있게 할 예정입니다.
- **프로필 데이터 한 곳 관리:** 연구, 논문, 경력, 학력, 기술, 자격증 정보는 `src/content/profile.ts` 하나에서 관리합니다. 이력서가 바뀌면 이 파일과 `public/resume.pdf`만 바꾸면 사이트 전체에 반영됩니다.

## 기술 스택

| 구분 | 사용 기술 |
| :--- | :--- |
| 프레임워크 | React 19, TypeScript 5 |
| 빌드 | Vite 7 |
| 스타일 | Tailwind CSS 4 |
| 콘텐츠 | MDX 3 |
| 라우팅 | React Router 7 |
| 코드 품질 | ESLint, Prettier |
| 배포 | Netlify |

## 실행 방법

```bash
git clone https://github.com/HoGenny/portfolio.git
cd portfolio
npm install
npm run dev
```

## 폴더 구조

기능 단위로 폴더를 나눴습니다.

```text
src/
├── app/                # 앱 진입점과 라우터
├── assets/             # 아이콘과 정적 이미지
├── content/            # 콘텐츠 데이터
│   ├── profile.ts      # 프로필·연구·논문·경력·학력·기술
│   └── projects/       # 프로젝트별 폴더 (case-study.mdx + meta.ts)
├── features/           # 데이터 로딩과 모델
├── pages/              # 페이지 컴포넌트
│   └── Home/sections/  # 홈 화면 섹션
└── shared/             # 공통 컴포넌트
    ├── layout/         # 사이트 레이아웃과 내비게이션
    ├── mac/            # Dock, 메뉴 막대 등 macOS 스타일 UI
    ├── ui/             # 공통 UI
    └── styles/         # Tailwind 설정과 전역 스타일
```

## 참고

- 이메일: tyui3024@gachon.ac.kr
- Copyright © 2025–2026 HoGenny. All rights reserved.
