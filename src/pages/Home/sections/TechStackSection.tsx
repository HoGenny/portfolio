import { useMemo, useState } from "react";

type Category = "frontend" | "library" | "infra" | "tools" | "db" | "docs";

type TechItem = {
  key: string;     // 파일명(확장자 제외) = aws, tailwindcss ...
  label: string;   // 화면 표시용
  category: Category;
};

// ✅ 아이콘 자동 로드 (폴더 내 svg 전부 매핑)
const ICONS = import.meta.glob("../../../assets/tech/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function iconUrl(key: string) {
  // glob 키는 ".../assets/tech/aws.svg" 이런 형태
  const match = Object.entries(ICONS).find(([path]) => path.endsWith(`/${key}.svg`));
  return match?.[1] ?? null;
}

const TABS: { id: Category; label: string }[] = [
  { id: "frontend", label: "프론트엔드" },
  { id: "library", label: "라이브러리" },
  { id: "infra", label: "인프라·배포" },
  { id: "tools", label: "개발도구" },
  { id: "db", label: "데이터베이스" },
  { id: "docs", label: "문서" },
];

const TECH: TechItem[] = [
  // 프론트엔드
  { key: "html", label: "HTML", category: "frontend" },
  { key: "css", label: "CSS", category: "frontend" },
  { key: "javascript", label: "JavaScript", category: "frontend" },
  { key: "react", label: "React", category: "frontend" },

  // 라이브러리/프레임워크
  { key: "bootstrap", label: "Bootstrap", category: "library" },
  { key: "tailwindcss", label: "TailwindCSS", category: "library" },
  { key: "redux", label: "Redux", category: "library" },
  { key: "nodejs", label: "Node.js", category: "library" },
  { key: "selenium", label: "Selenium", category: "library" },
  { key: "pytorch", label: "PyTorch", category: "library" },

  // 인프라·배포
  { key: "aws", label: "AWS", category: "infra" },
  { key: "docker", label: "Docker", category: "infra" },
  { key: "linux", label: "Linux", category: "infra" },
  { key: "netlify", label: "Netlify", category: "infra" },
  { key: "git", label: "Git", category: "infra" },
  { key: "github", label: "GitHub", category: "infra" },

  // 개발도구
  { key: "vscode", label: "VS Code", category: "tools" },
  { key: "eclipse", label: "Eclipse", category: "tools" },

  // 데이터베이스
  { key: "dynamodb", label: "DynamoDB", category: "db" },
  { key: "mongodb", label: "MongoDB", category: "db" },
  { key: "mysql", label: "MySQL", category: "db" },

  // 문서·CMS
  { key: "markdown", label: "Markdown", category: "docs" },
  { key: "wordpress", label: "WordPress", category: "docs" },

  // 언어(원하면 별도 탭 만들 수도 있는데, 6탭 유지하려면 tools로 묶기보다 아래처럼 docs/tools에 섞기 애매해서
  // => 일단 “기술 전체 표시 + 강조” 목적이면 docs/tools 어느 쪽이든 넣을 수 있어.
  { key: "c", label: "C", category: "tools" },
  { key: "java", label: "Java", category: "tools" },
  { key: "python", label: "Python", category: "tools" },
];

export default function TechStackSection() {
  // ✅ 처음엔 전체(= 강조 없음). 탭 클릭 시 강조. 같은 탭 다시 누르면 전체로 복귀.
  const [active, setActive] = useState<Category | null>(null);

  const items = useMemo(() => TECH, []);
  const isHighlighted = (t: TechItem) => active === null || t.category === active;

  return (
    <div>
      <div className="pf-kicker">기술 스택 및 도구</div>
      <h2 className="pf-title">아래의 기술을 사용할 수 있습니다.</h2>

      {/* ✅ 6개 탭만 */}
      <div className="mt-16 flex justify-center">
        <div className="pf-card rounded-full p-2 flex flex-wrap gap-2 bg-white/5">
          {TABS.map((c) => {
            const on = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActive((prev) => (prev === c.id ? null : c.id))}
                className={[
                  "pf-focus-ring",
                  "rounded-full px-6 py-3 text-[18px] font-extrabold transition",
                  on ? "bg-white text-black" : "text-white/55 hover:text-white",
                ].join(" ")}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 아이콘 그리드: 전체 표시 + 탭 선택 시 강조/비강조 */}
      <div className="mt-14 flex justify-center">
        <div className="pf-card px-8 sm:px-10 py-8 sm:py-10 w-[min(860px,92vw)]">
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-5 sm:gap-6 place-items-center">
            {items.map((t) => {
              const on = isHighlighted(t);
              const url = iconUrl(t.key);

            return (
            <div key={t.key} className="relative group">
                <div
                className={[
                    "h-[64px] w-[64px] sm:h-[74px] sm:w-[74px] rounded-2xl",
                    "grid place-items-center select-none",
                    "border transition-all duration-200",
                    on
                    ? "bg-white/95 border-white/30 text-black scale-[1.03] shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
                    : "bg-white/10 border-white/10 text-white/40 opacity-60",
                ].join(" ")}
                >
                {url ? (
                    <img
                    src={url}
                    alt={t.label}
                    className={["h-8 w-8 sm:h-10 sm:w-10", on ? "opacity-100" : "opacity-70"].join(" ")}
                    draggable={false}
                    />
                ) : (
                    <span className="text-xs font-black tracking-tight">
                    {t.key.toUpperCase()}
                    </span>
                )}
                </div>

                {/* ✅ Tooltip */}
                <div
                className={[
                    "pointer-events-none",
                    "absolute left-1/2 bottom-full mb-3 -translate-x-1/2",
                    "mt-3",
                    "px-3 py-2 rounded-lg",
                    "text-sm font-extrabold",
                    "bg-black/60 border border-white/10 backdrop-blur-xl",
                    "text-white/90 whitespace-nowrap",
                    "opacity-0 translate-y-1",
                    "transition duration-150",
                    "group-hover:opacity-100 group-hover:translate-y-0",
                ].join(" ")}
                >
                {t.label}
                </div>
            </div>
            );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
