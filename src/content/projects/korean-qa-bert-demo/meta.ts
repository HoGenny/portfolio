import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "korean-qa-bert-demo",
  title: "BERT 기반 한국어 질의응답(MRC) 시스템",
  summary:
    "지문과 질문을 넣으면 지문 안에서 답을 찾아 주는 한국어 질의응답 모델입니다. 한국어 BERT를 KLUE-MRC로 파인튜닝하고 Gradio 데모를 만들었습니다.",
  categoryKey: "ai",
  tags: ["python", "pytorch"],
  teamSize: 1,
  period: "2024.05 ~ 2024.06",
  order: 4,
  role: "개인 프로젝트 · 자연어처리 수업",
  thumbnail: "/projects/korean-qa-bert-demo.webp",
  highlights: [
    "긴 지문을 128토큰씩 겹쳐 잘라(Sliding Window) 답이 잘리지 않게 처리",
    "글자 기준 정답 위치를 토큰 위치로 변환, 답 없는 조각은 [CLS]로 학습",
    "검증 손실로 과적합을 확인하고 가장 좋은 epoch 모델 저장",
    "학습한 모델을 Hugging Face에 올리고 Gradio 데모 제공",
  ],
  links: {
    demo: "",
    github: "https://github.com/HoGenny/klue-qa-bert",
  },
};

export default meta;
