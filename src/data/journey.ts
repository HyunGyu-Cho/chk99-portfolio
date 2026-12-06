// 현재 개발 중인 프로젝트(DonWorry 2.0) 정보와 로드맵
export type RoadmapStatus = "completed" | "in-progress" | "planned";

export const currentProject = {
  title: "DonWorry 2.0",
  summary: "금융 거래 생명주기를 중심으로 확장하는 PG 플랫폼",
  description:
    "기존 DonWorry의 결제·이상거래 대응 시스템과 AI 조사 Agent를 기반으로 환불, 정산, 가맹점 관리, 모의 금융기관 및 보안 운영까지 확장하는 개인 프로젝트입니다. 기술적 선택부터 실제 구현까지 직접 검증합니다.",
  period: "2026 — Present",
  repository: "https://github.com/HyunGyu-Cho/DonWorry_V2",
  technologies: ["Java", "Spring Boot", "MySQL", "Docker", "Modular Monolith"]
};

export const roadmap: {
  title: string;
  description: string;
  status: RoadmapStatus;
}[] = [
  {
    title: "서비스 기획 및 초기 설계",
    description: "PG 업무 분석, 시스템 경계 및 아키텍처 설계",
    status: "completed"
  },
  {
    title: "가맹점 연동 및 모의 금융기관",
    description: "가맹점 도메인, API 인증, 모의 카드사 구현",
    status: "in-progress"
  },
  {
    title: "결제·환불·정산 시스템",
    description: "금융 거래 생명주기 및 장애 대응 구조",
    status: "planned"
  },
  {
    title: "보안 및 AI Agent 고도화",
    description: "v1 AI 조사 Agent를 이상행동 조사·운영 자동화로 확장",
    status: "planned"
  }
];

export const statusLabel: Record<RoadmapStatus, string> = {
  completed: "완료",
  "in-progress": "진행 중",
  planned: "예정"
};
