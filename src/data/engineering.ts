// Engineering 섹션: 기술 나열 대신 실제 문제 해결 사례를 관련 프로젝트와 연결합니다.
// 사례 목록은 노션 'Developer Portfolio' 03. 핵심 기술 사례를 바탕으로 하되,
// FDS ML 두 사례를 하나로 합치고 내부자 보안 사례를 더했습니다(2026-12-04).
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
      "동시성 테스트로 조회수 처리의 교착 상태를 발견하고, 잠금 순서와 조건부 UPDATE로 조회수·좋아요·평점 집계의 정합성을 지켰습니다.",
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
    title: "FDS 모델 검증과 ML Shadow Mode",
    description:
      "합성 거래 데이터로 사기 탐지 성능과 오탐 위험을 비교하고, 고른 모델은 실제 결제 판정과 분리된 Shadow Mode로만 붙였습니다.",
    projects: ["donworry"]
  },
  {
    area: "SECURITY",
    title: "내부자 위협 탐지와 고객정보 접근 통제",
    description:
      "보안 직원의 고객정보 접근을 담당 범위로 제한하고 기록·탐지해, 이상 행동과 크리덴셜 스터핑으로 탈취된 계정을 차단하도록 설계·구현했습니다.",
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
