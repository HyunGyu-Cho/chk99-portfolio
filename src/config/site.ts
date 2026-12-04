// 사이트 전역 정보와 외부 링크를 한 곳에서 관리합니다.
export const site = {
  name: "CHK99",
  author: "조현규",
  role: "Backend Engineer",
  url: "https://chk99.cloud",
  description:
    "데이터 정합성과 시스템의 신뢰성을 중심으로 금융 IT, 보안, AI Engineering을 탐구하는 개발자 포트폴리오"
} as const;

export const links = {
  github: "https://github.com/HyunGyu-Cho",
  blog: "https://techtaurant.com/users/019ef4f3-712d-766d-aa59-046269810fb3"
} as const;

export interface NavItem {
  label: string;
  href: string;
  /** 홈에서 스크롤 스파이로 활성화할 섹션 id */
  section?: string;
  /** 이 경로로 시작하는 페이지에서 활성화 */
  match?: string;
}

export const navItems: NavItem[] = [
  { label: "Projects", href: "/projects/", section: "work", match: "/projects/" },
  { label: "Engineering", href: "/#engineering", section: "engineering" },
  { label: "Notes", href: "/notes/", section: "notes", match: "/notes/" },
  { label: "About", href: "/#about", section: "about" }
];
