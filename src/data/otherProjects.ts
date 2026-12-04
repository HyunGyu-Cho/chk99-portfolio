// 기타 프로젝트. 상세 페이지 없이 목록으로만 보여 줍니다. 최근에 끝난 것부터 둡니다.
// 확인되지 않은 기능·성과는 적지 않습니다.
import type { ActivityLink } from "./activities";

export interface OtherProject {
  title: string;
  description: string;
  stack: string[];
  links: ActivityLink[];
}

export const otherProjects: OtherProject[] = [
  {
    title: "fds-ml · FDS 모델 실험",
    description:
      "DonWorry 이상거래 탐지를 위해 합성 거래 데이터를 만들고, 규칙 기반·Random Forest·XGBoost 등을 같은 기준으로 비교한 실험 저장소입니다. 여기서 고른 RF v2가 DonWorry ML Shadow 모델로 쓰였습니다.",
    stack: ["Python", "scikit-learn", "XGBoost"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/fds-ml", external: true },
      { label: "관련 노트", href: "/notes/fds-ml-time-split-leakage/" }
    ]
  },
  {
    title: "대용량 조회 API 실습",
    description:
      "대용량 데이터 스터디의 실습 자료입니다. 회원·계좌·거래내역 대량 데이터를 적재하고, 깊은 OFFSET 대신 Cursor 페이지네이션과 인덱스 후보를 검토하는 은행 도메인 조회 API를 구성했습니다.",
    stack: ["Spring Boot", "JPA", "MySQL"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/BackendStudy", external: true }
    ]
  },
  {
    title: "S/W 활용률 통계 API",
    description:
      "API 명세 문서를 작성하고 연도·월·일·부서별 접속자 통계 API를 구현했습니다. 공휴일 API를 연동해 휴일을 제외한 로그인 수를 집계하고, 외부 API 장애 시에도 통계는 정상 반환되게 했습니다.",
    stack: ["Spring Boot", "MyBatis", "MariaDB"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/Comento", external: true }
    ]
  },
  {
    title: "Spring Security JWT 인증",
    description:
      "Spring Security와 JWT로 회원가입, 로그인, Refresh Token 재발급(rotation), 로그아웃 시 토큰 무효화까지 인증 흐름을 직접 구현하고 React 화면과 연결했습니다.",
    stack: ["Spring Security", "JWT", "JPA", "React"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/securityPractice", external: true }
    ]
  },
  {
    title: "머신러닝·딥러닝 학습",
    description:
      "데이터 분석과 시각화, 분류 모델 비교, 군집(K-means·계층적 군집), CNN 이미지 분류(CIFAR-10)를 직접 실습하며 정리했습니다.",
    stack: ["Python", "pandas", "scikit-learn", "TensorFlow"],
    links: [
      { label: "분석", href: "https://github.com/HyunGyu-Cho/AI_Assignment1", external: true },
      { label: "분류", href: "https://github.com/HyunGyu-Cho/AI_Assignment2", external: true },
      { label: "군집", href: "https://github.com/HyunGyu-Cho/AI_Assignment3", external: true },
      { label: "CNN", href: "https://github.com/HyunGyu-Cho/AI_Assignment4", external: true }
    ]
  },
  {
    title: "Smart Healthcare · 졸업 프로젝트",
    description:
      "인바디 데이터를 GPT-4o로 분석해 체형 분석과 운동·식단 추천을 제공하는 웹 서비스입니다. 저장소에는 최종 제출본이 올라가 있습니다.",
    stack: ["Spring Boot", "JWT", "MySQL", "React"],
    links: [
      { label: "GitHub", href: "https://github.com/HyunGyu-Cho/CapstonDesign_final", external: true }
    ]
  },
  {
    title: "컴퓨터비전 학습",
    description:
      "카메라 캘리브레이션과 렌즈 왜곡 보정, 카메라 자세 추정을 공부하며 체스보드 영상 위에 AR 도형을 표시하는 데까지 정리했습니다.",
    stack: ["Python", "OpenCV"],
    links: [
      { label: "캘리브레이션", href: "https://github.com/HyunGyu-Cho/CalibAndCorrect", external: true },
      { label: "AR", href: "https://github.com/HyunGyu-Cho/Camera-Pose-Estimation-and-AR", external: true }
    ]
  }
];
