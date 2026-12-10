import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "korean-qa-bert-demo",
  title: "BERT 기반 한국어 질의응답(MRC) 시스템",
  summary:
    "KLUE-MRC 기반으로 beomi/kcbert-base를 파인튜닝하고, Gradio 데모로 한국어 MRC(QA) 파이프라인을 구현했습니다.",
  categoryKey: "ai",
  tags: ["python", "pytorch", "git", "github"],
  teamSize: 1,
  period: "2024.05 ~ 2024.06",
  order: 4,
  role: "개인 프로젝트 · 학기 기말 과제",
  thumbnail: "/projects/korean-qa-bert-demo.webp",
  highlights: [
    "Sliding Window(doc_stride=128)로 긴 지문 처리",
    "정답 Character → Token span 매핑 로직 구현",
    "Trainer + fp16으로 Colab GPU 환경에서 학습 효율 최적화",
    "검증 손실 증가(과적합) 분석 및 개선 방향 도출",
  ],
  links: {
    demo: "",
    github: "https://github.com/HoGenny/university-nlp-final-project",
  },
};

export default meta;
