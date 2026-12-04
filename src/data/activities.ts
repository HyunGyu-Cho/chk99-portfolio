// 교육 및 활동. 최근 순서(역순)로 둡니다. 구현 성과로 확정되지 않은 내용은 운영·학습 경험으로만 표현합니다.
export interface ActivityLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Activity {
  title: string;
  period: string;
  description: string;
  links: ActivityLink[];
}

export const activities: Activity[] = [
  {
    title: "신한DS 금융 SW 아카데미",
    period: "2026.05 — 2026.11",
    description: "풀스택 개발자 양성 과정에서 팀 프로젝트로 CakeShop과 DonWorry를 개발했습니다.",
    links: [
      { label: "CakeShop", href: "/projects/cakeshop/" },
      { label: "DonWorry", href: "/projects/donworry/" }
    ]
  },
  {
    title: "대용량 데이터 스터디장",
    period: "2026.06 — 2026.09",
    description:
      "인덱스, 실행계획, OFFSET·Cursor 페이지네이션, 집계 쿼리를 주제로 주차별 교육자료와 실습을 구성하고 운영했습니다.",
    links: [
      { label: "BackendStudy", href: "https://github.com/HyunGyu-Cho/BackendStudy", external: true }
    ]
  },
  {
    title: "코멘토 SW개발 직무부트캠프",
    period: "2026.03 — 2026.04",
    description:
      "REST API 명세 작성, MyBatis 기반 S/W 활용률 통계 API 구현, 공휴일 API 연동과 테스트 코드를 작성했습니다.",
    links: [
      { label: "Comento", href: "https://github.com/HyunGyu-Cho/Comento", external: true }
    ]
  }
];
