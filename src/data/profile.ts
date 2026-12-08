// 홈 Hero·How I work와 PDF(/print/)가 함께 쓰는 소개 문구입니다. 한 곳만 고치면 둘 다 바뀝니다.
export const profile = {
  positioning: "Backend · AI Agent · AX",
  // Hero 제목. 줄 단위로 끊어 표시합니다.
  headline: ["AI를 시스템에", "믿을 수 있게 연결합니다."],
  intro: "LLM과 코드의 책임을 나누고, Guardrail과 평가로 검증하는 백엔드 개발자입니다."
} as const;

// 개발 철학: AI와 코드의 역할을 나누는 3단 원칙
export const principles = [
  {
    title: "AI에게 맡기지 않을 일부터 정합니다",
    description:
      "판정, 금액, 정해진 조회처럼 틀리면 안 되는 일은 코드와 사람이 맡고, AI에게는 상황마다 달라지는 판단만 맡깁니다."
  },
  {
    title: "AI의 출력은 코드로 검증합니다",
    description:
      "근거·숫자·표현을 코드로 검사하는 Guardrail을 두고, AI가 멈춰도 서비스는 멈추지 않도록 Fallback을 설계합니다."
  },
  {
    title: "주장은 실측으로 확인합니다",
    description:
      "AI 리뷰의 주장도, 제 설계도 반복 실행과 측정으로 확인하고 한계를 함께 기록합니다."
  }
];
