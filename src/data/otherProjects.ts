// 기타 프로젝트(개인). 상세 페이지 없이 목록 한 줄로만 보여 줍니다. 최근 순서(역순)로 둡니다.
// 확인되지 않은 기능·성과는 적지 않습니다.
import type { ActivityLink } from "./activities";

export interface OtherProject {
  title: string;
  period: string;
  description: string;
  stack: string[];
  links: ActivityLink[];
}

export const otherProjects: OtherProject[] = [
  {
    title: "fds-ml · FDS 모델 실험",
    period: "2026.11",
    description:
      "DonWorry 이상거래 탐지를 위해 합성 거래 데이터를 만들고, 규칙 기반·Random Forest·XGBoost 등을 같은 기준으로 비교한 실험 저장소입니다. 여기서 고른 RF v2가 DonWorry ML Shadow 모델로 쓰였습니다.",
    stack: ["Python", "scikit-learn", "XGBoost"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/fds-ml", external: true },
      { label: "관련 노트", href: "/notes/fds-ml-time-split-leakage/" }
    ]
  },
  {
    title: "Smart Healthcare · 졸업 프로젝트",
    period: "2025.03 — 2025.11",
    description:
      "인바디 데이터를 GPT-4o로 분석해 체형 분석과 운동·식단 추천을 제공하는 웹 서비스입니다. 저장소에는 최종 제출본이 올라가 있습니다.",
    stack: ["Spring Boot", "JWT", "MySQL", "React"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/CapstonDesign_final", external: true }
    ]
  }
];
