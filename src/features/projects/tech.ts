const TECH_LABEL: Record<string, string> = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  bootstrap: "Bootstrap",
  nodejs: "Node.js",
  mongodb: "MongoDB",
  aws: "AWS",
  dynamodb: "DynamoDB",
  netlify: "Netlify",
  python: "Python",
  pytorch: "PyTorch",
  java: "Java",
  eclipse: "Eclipse",
  git: "Git",
  github: "GitHub",
  markdown: "Markdown",
  react: "React",
  tailwindcss: "Tailwind CSS",
  nextjs: "Next.js",
  typescript: "TypeScript",
  flutter: "Flutter",
  fastapi: "FastAPI",
  docker: "Docker",
  vite: "Vite",
  mdx: "MDX",
  canvas: "Canvas 2D",
};

export function techLabel(key: string) {
  return TECH_LABEL[key.toLowerCase()] ?? key;
}
