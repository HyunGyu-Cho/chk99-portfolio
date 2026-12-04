// 자격. 최근 취득 순서(역순)로 둡니다.
export interface Certification {
  name: string;
  date: string;
}

export const certifications: Certification[] = [
  {
    name: "SQL 개발자 (SQLD)",
    date: "2026.03.27"
  },
  {
    name: "TOEIC Speaking AL (170)",
    date: "2026.01.03"
  },
  {
    name: "정보처리기사",
    date: "2025.12.24"
  }
];
