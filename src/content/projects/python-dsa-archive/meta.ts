import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "python-dsa-archive",
  title: "Python 자료구조 및 알고리즘 구현 아카이브",
  summary:
    "자료구조 수업에서 배운 탐색, 재귀, 그래프, 정렬, 문자열, 힙을 주차별 파이썬 코드 100개로 직접 구현하고 정리한 저장소입니다.",
  categoryKey: "cs",
  tags: ["python"],
  teamSize: 1,
  period: "2025.03 ~ 2025.06",
  order: 6,
  role: "개인 학습 · 자료구조 수업",
  highlights: [
    "정렬 7종, 탐색, 스택·큐·덱·힙·연결 리스트 직접 구현",
    "DFS·BFS, 백트래킹, BFS 최단 경로와 경로 복원",
    "KMP, 라빈-카프 문자열 검색",
    "같은 문제를 여러 자료구조로 다시 풀어 비교",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/data-structures-python" },
};

export default meta;
