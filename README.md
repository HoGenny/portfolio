# 🎨 HoGenny's Portfolio

![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.0.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)

> **"Data-Driven & User-Centric"**
>
> 개인 프로젝트와 기술적 경험을 아카이빙하기 위해 구축한 웹 포트폴리오입니다.
> **React 19**와 **Tailwind CSS v4** 등 최신 기술 스택을 적용하였으며, 콘텐츠 관리를 위해 **MDX 기반의 파일 시스템 CMS**를 직접 구축했습니다.

🔗 **Live Demo:** [https://singular-clafoutis-fd1e7b.netlify.app/](https://singular-clafoutis-fd1e7b.netlify.app/)

---

## 💡 개발 동기 (Motivation)

기존의 정형화된 템플릿이나 블로그 플랫폼(Notion, Tistory)으로는 프로젝트의 기술적 챌린지와 해결 과정을 온전히 담아내기 어렵다고 느꼈습니다.

1. **Customizability**: 프로젝트 성격에 따라 레이아웃과 디자인을 자유롭게 변경하고 싶었습니다.
2. **Performance**: 불필요한 스크립트 로딩 없는 최적화된 성능을 목표로 했습니다.
3. **Developer Experience**: 개발자답게, 마크다운(Code)으로 콘텐츠를 관리하고 Git으로 버전 관리를 하고 싶었습니다.

이러한 니즈를 충족하기 위해 **Vite 기반의 SPA(Single Page Application)** 환경에서 **MDX**를 활용하여 유지보수성과 확장성을 모두 잡은 포트폴리오를 직접 개발하게 되었습니다.

---

## ✨ 주요 기능 및 특징 (Key Features)

### 1. 🖥️ macOS 스타일의 Dock Navigation
- 사용자가 직관적으로 메뉴를 탐색할 수 있도록 macOS의 Dock 인터페이스를 웹으로 구현했습니다.
- 마우스 오버 시 아이콘이 부드럽게 확대되는 애니메이션을 적용하여 인터랙티브한 경험을 제공합니다.

### 2. 📝 MDX 기반 케이스 스터디 (File-system based CMS)
- 프로젝트의 상세 내용은 `case-study.mdx` 파일로 관리됩니다.
- 단순 텍스트뿐만 아니라 **React 컴포넌트, 인터랙티브 그래프, 코드 블록**을 문서 내에 직접 삽입할 수 있습니다.
- `frontmatter`를 활용해 프로젝트의 메타데이터(기간, 태그, 역할 등)를 구조적으로 관리합니다.

### 3. ⚡️ 모달 라우팅 (Modal Routing)
- 프로젝트 상세 내용을 볼 때 페이지가 전환되지 않고, 현재 맥락을 유지한 채 **모달(Modal)**이 열립니다.
- `react-router-dom`을 활용하여 모달 상태에서도 **고유 URL**을 가지며, 뒤로 가기 및 새로고침 시에도 정상적으로 동작합니다.

---

## 🛠 기술 스택 (Tech Stack)

| Category | Technology | Version | Description |
| :--- | :--- | :--- | :--- |
| **Core** | React | 19.x | 최신 React 기능을 활용한 UI 구축 |
| **Language** | TypeScript | 5.x | 정적 타이핑을 통한 안정성 확보 |
| **Build** | Vite | 7.x | 초고속 HMR 및 빌드 성능 제공 |
| **Styling** | Tailwind CSS | 4.x | 유틸리티 퍼스트 CSS 프레임워크 |
| **Content** | MDX | 3.x | Markdown에 JSX를 결합한 콘텐츠 관리 |
| **Routing** | React Router | 7.x | 클라이언트 사이드 라우팅 및 모달 관리 |
| **Formatting** | Prettier / ESLint | - | 코드 품질 관리 및 스타일 통일 |

---

## 📂 프로젝트 구조 (Architecture)

기능(Feature) 중심의 폴더 구조를 채택하여 유지보수성을 높였습니다.

```bash
src/
├── app/                  # 앱 진입점 및 전역 라우터 설정
├── assets/               # SVG 아이콘 및 정적 이미지
├── content/              # [CMS] 프로젝트 데이터 저장소
│   └── projects/         # 각 프로젝트별 폴더 (MDX + Meta.ts)
├── features/             # 비즈니스 로직 (데이터 로딩, 모델링)
├── pages/                # 페이지 컴포넌트 (Home 등)
│   └── Home/
│       └── sections/     # 홈 화면을 구성하는 세부 섹션 컴포넌트
└── shared/               # 공통 컴포넌트 및 유틸리티
    ├── layout/           # SiteShell, DockNav 등 레이아웃
    └── styles/           # Tailwind 설정 및 전역 스타일
```

---

## 🚀 로컬 실행 (Run Locally)

이 프로젝트를 로컬 환경에서 실행하여 테스트해볼 수 있습니다.

```bash
# 1. 저장소 클론
git clone [https://github.com/HoGeeny/portfolio.git](https://github.com/HoGeeny/portfolio.git)

# 2. 프로젝트 폴더로 이동
cd portfolio

# 3. 의존성 패키지 설치
npm install

# 4. 개발 서버 실행
npm run dev
```

---

## 📞 Contact

새로운 기술적 도전과 협업 기회는 언제나 환영합니다.

- Email: tyui3024@icloud.com
- GitHub: github.com/HoGenny

---

Copyright © 2025 HoGenny. All rights reserved.
