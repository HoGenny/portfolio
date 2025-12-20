export type ProjectCategoryKey = "full-stack" | "ai" | "cloud" | "java" | "cs";

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  categoryKey: ProjectCategoryKey;
  stackLine?: string;
  teamSize?: number;
  period?: string;
  tags: string[];
  thumbnail?: string;
  links: { github?: string; demo?: string };
  highlights: string[];
};
