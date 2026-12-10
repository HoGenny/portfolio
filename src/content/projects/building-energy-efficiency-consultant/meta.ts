import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "building-energy-efficiency-consultant",
  title: "신직업 제안: 건물 에너지 효율화 컨설턴트",
  summary:
    "기후위기 시대 건물 탄소 문제를 해결하는 융합 전문가 직업 모델을 설계하고, 역량/시장성/일자리 전략을 제시했습니다.",
  categoryKey: "cs",
  tags: ["markdown"],
  teamSize: 3,
  period: "2025.06 ~ 2025.09",
  // 기술 프로젝트가 아니어서 목록에서 숨김 (다시 보이려면 이 줄 삭제)
  hidden: true,
  highlights: [
    "정밀진단→전략수립→실행관리→성과검증→탄소관리 5단계 프로세스 설계",
    "기술/정책/비즈니스 3대 핵심 역량 구조화",
    "시장성 및 일자리 창출 전략 제시",
  ],
  links: { demo: "", github: "" },
};

export default meta;
