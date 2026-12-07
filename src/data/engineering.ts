// Engineering 섹션: 기술 나열 대신 실제 문제 해결 사례를 근거 기록과 관련 프로젝트에 연결합니다.
// 순서: AI Agent 사례 → AX(개발 프로세스) → FDS·보안·데이터 순. 노션 'Developer Portfolio' 03도 같은 순서로 맞춥니다.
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
    area: "AI AGENT",
    title: "AI가 판정하지 않는 조사 보고서",
    description:
      "AI 판정 권고를 정답 50건과 대조해 사기 23건 중 \"승인 취소 검토\"가 0건임을 확인하고, 판정은 보안 직원이 하도록 돌렸습니다(Human-in-the-Loop). 결과가 늘 같던 기본 조회 5개는 코드로 옮겨, 보고서 생성 13.4초 중 9.2초를 차지하던 AI의 조회 순서 선택을 없앴습니다.",
    evidence: {
      label: "DonWorry PR #650",
      href: "https://github.com/team-sweethan/DonWorry/pull/650"
    },
    moreEvidence: [
      { label: "ADR-0009", href: "https://github.com/team-sweethan/DonWorry/blob/dev/docs/decisions/0009-ai-investigation-call-structure.md" },
      { label: "PR #580", href: "https://github.com/team-sweethan/DonWorry/pull/580" },
      { label: "PR #632", href: "https://github.com/team-sweethan/DonWorry/pull/632" }
    ],
    projects: [{ id: "donworry", section: "2-2-ai는-판정하지-않는-조사-보고서" }]
  },
  {
    area: "AI AGENT",
    title: "근거 기반 Agentic Workflow와 Guardrail",
    description:
      "금액·날짜처럼 틀리면 안 되는 값은 코드가 검증하고, AI에게는 조사 계획과 Tool Calling만 맡겼습니다. 도구가 실제로 돌려준 자료만 근거로 인정(Grounding)하고 초안을 코드로 후검증해(Output Guardrail), 50회 반복 평가에서 판정 표현과 지어낸 인용이 0번임을 확인했습니다.",
    evidence: {
      label: "Proofy Agent 설계 문서",
      href: "https://github.com/proofy-ai/proofy-server/blob/dev/docs/agent-design-v2.md"
    },
    projects: [{ id: "proofy", section: "2-1-agent-workflow--코드와-ai의-역할-나누기" }]
  },
  {
    area: "AX · 개발 프로세스",
    title: "6명이 AI를 같은 규칙으로 쓰게 한 하네스",
    description:
      "AI 작업 규칙(AGENTS.md·CLAUDE.md)을 문서에만 두지 않고 모듈 의존 방향·DB 마이그레이션 규칙을 테스트와 CI로 강제했고, 규칙 표와 실제 테스트가 어긋나지 않게 양방향으로 대조했습니다. AI 리뷰의 주장도 실측으로 확인해, 틀린 근거를 결정 기록에서 정정했습니다.",
    evidence: {
      label: "DonWorry PR #61",
      href: "https://github.com/team-sweethan/DonWorry/pull/61"
    },
    moreEvidence: [
      { label: "DonWorry PR #4", href: "https://github.com/team-sweethan/DonWorry/pull/4" },
      { label: "CakeShop PR #155", href: "https://github.com/team-sweethan/cakeshop/pull/155" },
      { label: "CakeShop PR #358", href: "https://github.com/team-sweethan/cakeshop/pull/358" }
    ],
    projects: [
      { id: "donworry", section: "2-1-프로젝트-기반과-ai-협업-하네스" },
      { id: "cakeshop", section: "2-1-프로젝트-기반과-ai-협업-하네스" }
    ]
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
  }
];
