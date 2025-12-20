import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@mdx-js/rollup";

// 기존 플러그인
import remarkGfm from "remark-gfm";

// 🔹 새로 추가된 플러그인 import
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import rehypeHighlight from "rehype-highlight";
import rehypeCodeTitles from "rehype-code-titles";

export default defineConfig({
  plugins: [
    {
      // MDX 플러그인을 React 플러그인보다 먼저 실행하기 위해 spread 연산자와 enforce: 'pre' 사용
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [
          remarkGfm,           // 기존: GitHub Flavored Markdown (표, 취소선 등)
          remarkFrontmatter,   // 🔹 추가: '---' 부분 인식
          remarkMdxFrontmatter // 🔹 추가: '---' 내용을 frontmatter 변수로 변환
        ],
        rehypePlugins: [
          rehypeCodeTitles,
          rehypeHighlight      // 🔹 추가: 코드 블록(python 등)에 하이라이팅 클래스 적용
        ]
      }) as any, 
    },
    react(),
    tailwindcss(),
  ],
});