import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "python-dsa-archive",
  title: "Python 자료구조 및 알고리즘 구현 아카이브",
  summary:
    "수업 이론을 기반으로 정렬/탐색/그래프/백트래킹 등을 Python으로 직접 구현하고, 주차별로 문서화한 학습 아카이브입니다.",
  categoryKey: "cs",
  tags: ["python", "git", "github", "markdown"],
  teamSize: 1,
  period: "2025.03 ~ 2025.06",
  order: 6,
  role: "학습 아카이브",
  highlights: [
    "정렬(선택/삽입/버블/퀵/머지/쉘/카운팅) 직접 구현",
    "탐색(선형/이분), 자료구조(스택/큐/덱/해싱) 구현",
    "DFS/BFS, N-Queen 백트래킹 및 가지치기 적용",
    "재귀 제한/큐 성능 문제 해결(setrecursionlimit, deque)",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/university-data-structures" },
};

export default meta;
