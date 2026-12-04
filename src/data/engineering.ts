// Engineering 섹션: 기술 나열 대신 실제 문제 해결 사례를 근거 기록과 관련 프로젝트에 연결합니다.
// 사례 목록은 노션 'Developer Portfolio' 03. 핵심 기술 사례와 같은 순서·구성입니다.
// (03 FDS ML은 노션에서 상세 페이지 03-1·03-2 두 개로 나뉘어 있습니다.)
// evidence: 제목이 여는 근거 기록(ADR·PR·실험 보고서). 직접 작성한 것만 넣습니다.
// projects: 관련 프로젝트. section은 상세 페이지의 해당 사례 제목 id(없으면 페이지 맨 위).
export type ProjectId = "donworry" | "proofy" | "cakeshop";

export interface EvidenceLink {
  label: string;
  href: string;
}

export interface EngineeringCase {
  area: string;
  title: string;
  description: string;
  evidence: EvidenceLink;
  moreEvidence?: EvidenceLink[];
  projects: { id: ProjectId; section?: string }[];
}

export const engineeringCases: EngineeringCase[] = [
  {
    area: "DATA",
    title: "데이터 정합성과 동시성 제어",
    description:
      "동시성 테스트로 조회수 처리의 교착 상태를 발견하고, 잠금 순서와 조건부 UPDATE로 조회수·좋아요·평점 집계의 정합성을 지켰습니다.",
    evidence: {
      label: "CakeShop PR #93",
      href: "https://github.com/team-sweethan/cakeshop/pull/93"
    },
    projects: [{ id: "cakeshop", section: "2-2-조회수-중복-방지와-교착-상태" }]
  },
  {
    area: "DATABASE",
    title: "검색 방식 선택과 쿼리 비용 측정",
    description:
      "운영 규모를 모르는 상태에서 검색 방식을 되돌리기 비용으로 고르고, 10만 건 측정으로 병목이 목록이 아닌 COUNT임을 확인했습니다.",
    evidence: {
      label: "CakeShop ADR-004",
      href: "https://github.com/team-sweethan/cakeshop/blob/dev/docs/community/decisions/ADR-004-post-search.md"
    },
    projects: [{ id: "cakeshop", section: "2-6-검색-방식-선택과-쿼리-비용-측정" }]
  },
  {
    area: "FDS · ML",
    title: "FDS 모델 검증과 ML Shadow Mode",
    description:
      "합성 거래 데이터로 사기 탐지 성능과 오탐 위험을 비교하고, 고른 모델은 실제 결제 판정과 분리된 Shadow Mode로만 붙였습니다.",
    evidence: {
      label: "fds-ml 동일 오탐 비교 성적표",
      href: "https://github.com/HyunGyu-Cho/fds-ml/blob/main/reports/scorecard.md"
    },
    projects: [{ id: "donworry", section: "2-4-fds-모델-검증과-ml-shadow-mode" }]
  },
  {
    area: "SECURITY",
    title: "내부자 위협 탐지와 고객정보 접근 통제",
    description:
      "보안 직원의 고객정보 접근을 담당 범위로 제한하고 기록·탐지해, 이상 행동과 크리덴셜 스터핑으로 탈취된 계정을 차단하도록 설계·구현했습니다.",
    evidence: {
      label: "DonWorry ADR-0082",
      href: "https://github.com/team-sweethan/DonWorry/blob/dev/docs/decisions/0082-insider-access-security.md"
    },
    projects: [{ id: "donworry", section: "2-3-내부자-접근-보안" }]
  },
  {
    area: "AI AGENT",
    title: "근거 기반 AI Agent 설계",
    description:
      "사용자 주장과 확인 가능한 자료를 대조해 부족하거나 상충하는 근거를 식별합니다.",
    evidence: {
      label: "Proofy Agent 설계 문서",
      href: "https://github.com/proofy-ai/proofy-server/blob/dev/docs/agent-design-v2.md"
    },
    projects: [{ id: "proofy", section: "2-1-agent-workflow--코드와-ai의-역할-나누기" }]
  },
  {
    area: "AI · 검증",
    title: "AI 개발 과정의 신뢰성 확보",
    description:
      "AI 코드 리뷰의 주장을 실제 실행 결과로 확인하고, 틀린 근거를 정정했습니다.",
    evidence: {
      label: "CakeShop PR #358",
      href: "https://github.com/team-sweethan/cakeshop/pull/358"
    },
    moreEvidence: [
      { label: "DonWorry PR #832", href: "https://github.com/team-sweethan/DonWorry/pull/832" }
    ],
    projects: [
      { id: "cakeshop", section: "2-1-프로젝트-기반과-ai-협업-하네스" },
      { id: "donworry", section: "2-4-fds-모델-검증과-ml-shadow-mode" }
    ]
  }
];
