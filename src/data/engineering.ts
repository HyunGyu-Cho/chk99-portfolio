// Engineering 섹션: 기술 나열 대신 실제 문제 해결 사례를 관련 프로젝트와 연결합니다.
// 사례 목록은 노션 'Developer Portfolio' 03. 핵심 기술 사례와 같은 순서·구성입니다.
// projects 값은 src/content/projects 의 항목 id 입니다. 여러 프로젝트에 걸친 사례는 여러 개를 넣습니다.
export type ProjectId = "donworry" | "proofy" | "cakeshop";

export interface EngineeringCase {
  area: string;
  title: string;
  description: string;
  projects: ProjectId[];
}

export const engineeringCases: EngineeringCase[] = [
  {
    area: "DATA",
    title: "데이터 정합성과 동시성 제어",
    description:
      "좋아요·후기 집계에서 동시 요청이 겹칠 때 정합성을 유지하는 처리 방식을 검토했습니다.",
    projects: ["cakeshop"]
  },
  {
    area: "DATABASE",
    title: "SQL 실행계획 기반 성능 분석",
    description:
      "실행계획과 인덱스를 근거로 조회 성능 개선 방안을 검토했습니다.",
    projects: ["cakeshop"]
  },
  {
    area: "FDS · ML",
    title: "FDS 모델 검증과 오탐 비용",
    description:
      "합성 금융 거래 데이터로 사기 탐지 성능과 정상 거래 오탐 위험을 함께 비교했습니다.",
    projects: ["donworry"]
  },
  {
    area: "FDS · ML",
    title: "ML Shadow Mode",
    description:
      "모델 평가 결과가 실제 결제 판정에 영향을 주지 않도록 기존 처리 경로와 분리했습니다.",
    projects: ["donworry"]
  },
  {
    area: "AI AGENT",
    title: "근거 기반 AI Agent 설계",
    description:
      "사용자 주장과 확인 가능한 자료를 대조해 부족하거나 상충하는 근거를 식별합니다.",
    projects: ["proofy"]
  },
  {
    area: "AI · 검증",
    title: "AI 개발 과정의 신뢰성 확보",
    description:
      "AI 코드 리뷰의 주장을 실제 실행 결과로 확인하고, 틀린 근거를 정정했습니다.",
    projects: ["cakeshop", "donworry"]
  }
];
