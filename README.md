# chk99.cloud

백엔드 개발자 조현규의 포트폴리오와 기술 노트입니다.

**근거로 설계하고, 실험으로 검증합니다.**
데이터 정합성과 시스템의 신뢰성을 중심으로 금융 IT, 보안, AI Engineering을 다룹니다.

🔗 **https://chk99.cloud**

## 사이트 구성

| 경로 | 내용 |
|---|---|
| `/` | 소개, 대표 프로젝트, 문제 해결 기록, 진행 중인 프로젝트, 기술 노트, 교육 및 활동, 연락처 |
| `/projects/` | 대표 프로젝트(DonWorry · Proofy · CakeShop) 상세와 기타 프로젝트 목록 |
| `/notes/` | 기술 노트 목록 (검색 · 분야 필터)과 상세 |

**대표 프로젝트**

- **DonWorry** — 금융 결제 및 이상거래 대응 시스템. AI 조사, 내부자 접근 보안, FDS ML 검증, ML Shadow Mode, 프로젝트 기반과 AI 협업 하네스
- **Proofy** — 근거 기반 금융 소명 AI Agent. 조사 계획, Tool Calling, 근거 검증, 초안 후검증, 재분석 구조
- **CakeShop** — 커머스 백엔드. 커뮤니티·후기 도메인, 동시성 제어와 데이터 정합성, 검색 쿼리 비용 측정, 프로젝트 기반과 AI 협업 하네스

## 기술 스택

- **Framework**: [Astro](https://astro.build) 7 (정적 사이트 생성)
- **Content**: Content Collections + MDX, Zod 스키마
- **Styling**: Tailwind CSS v4, Pretendard · JetBrains Mono
- **Code highlight**: Shiki (라이트/다크 듀얼 테마)
- **Hosting**: Cloudflare Workers Static Assets
- **SEO**: canonical, Open Graph, sitemap, robots.txt

서버, 데이터베이스, 로그인 기능은 없습니다. 모든 페이지는 빌드 시점에 HTML로 만들어집니다.

## 주요 기능

- 다크/라이트 테마 (선택값은 `localStorage`에 저장)
- 스크롤에 따라 나타나는 콘텐츠, 섹션별 내비게이션 강조
- 프로젝트·노트 상세의 목차와 읽기 진행 표시
- 기술 노트 검색과 분야 필터
- JavaScript가 꺼져 있거나 `prefers-reduced-motion` 환경에서도 모든 내용을 읽을 수 있도록 구성

## 프로젝트 구조

```text
src/
├── assets/projects/     프로젝트 화면 이미지 (빌드 시 WebP로 최적화)
├── components/          섹션과 UI 컴포넌트
├── config/site.ts       사이트 정보, 외부 링크, 내비게이션
├── content/
│   ├── projects/        프로젝트 상세 (MDX)
│   └── notes/           기술 노트 (MDX)
├── content.config.ts    콘텐츠 스키마와 노트 분야
├── data/                문제 해결 기록, 진행 중인 프로젝트, 교육 및 활동, 기타 프로젝트
├── layouts/             공통 · 프로젝트 · 노트 레이아웃
├── pages/               라우트 (/, /projects, /notes, 404)
├── styles/              전역 스타일, 본문(prose) 스타일
└── utils/               날짜 형식 등
```

## 콘텐츠 추가하기

### 기술 노트

`src/content/notes/`에 `.mdx` 파일을 추가합니다. 파일 이름이 주소가 됩니다.

```mdx
---
title: "글 제목"
description: "목록과 검색 결과에 보이는 요약"
category: "Backend"   # Backend · Database · CS · Security · Finance · AI · Infra
tags:
  - Spring
publishedAt: "2026-12-04"
draft: false          # true면 사이트에 나오지 않습니다
---

## 1. 본문
```

### 프로젝트

`src/content/projects/`에 `.mdx` 파일을 추가합니다.
필수 항목은 `content.config.ts`의 `projects` 스키마를 따릅니다.
`color`·`accent`는 서비스의 브랜드 색이고, `cover`가 없으면 시스템 흐름(`flow`)을 대신 보여 줍니다.

## 개발

Node.js 24 (`.node-version`) 기준입니다.

| 명령 | 동작 |
|---|---|
| `npm install` | 의존성 설치 |
| `npm run dev` | 개발 서버 실행 (`localhost:4321`) |
| `npm run build` | `./dist/`에 정적 사이트 빌드 |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |

## 배포

`main` 브랜치에 push하면 Cloudflare가 자동으로 빌드하고 배포합니다.
배포 설정은 `wrangler.jsonc`에 있습니다.

## 다른 곳의 글

- [Techtaurant](https://techtaurant.com/users/019ef4f3-712d-766d-aa59-046269810fb3) — 학습 정리와 Claude Code 활용 시리즈
- [GitHub](https://github.com/HyunGyu-Cho)
