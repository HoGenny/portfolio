// /src/pages/Home/sections/Projects/ProjectPage.tsx
import { useEffect, useMemo, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tooltip from "@radix-ui/react-tooltip";

// 🔹 스타일 추가 (highlight.js 테마)
import "highlight.js/styles/github-dark.css";

// getProjectDetail 구현은 위 2번 단계를 참고하여 수정되었다고 가정합니다.
import { getProjectDetail } from "../../../features/projects/content";
import type { ProjectCategoryKey, ProjectMeta } from "../../../features/projects/model";

/* =========================
   Tech icon loader (Vite)
========================= */
const TECH_ICONS = import.meta.glob("/src/assets/tech/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const TECH_ICON_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(TECH_ICONS).map(([path, url]) => {
    const name = path.split("/").pop()!.replace(/\.svg$/i, "").toLowerCase();
    return [name, url];
  })
);

export function techIconUrl(key: string) {
  return TECH_ICON_MAP[key.toLowerCase()] ?? null;
}

/* =========================
   Category Badge (shared)
   (기존 코드와 동일하여 생략 가능하지만 전체 문맥 유지를 위해 포함)
========================= */
const CATEGORY_MAP: Record<ProjectCategoryKey, { label: string; icon: ReactNode }> = {
  "full-stack": {
    label: "Full-Stack",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  ai: {
    label: "AI",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l1.2 4.2L17.4 7.4l-4.2 1.2L12 12.8l-1.2-4.2L6.6 7.4l4.2-1.2L12 2zM19 13l.8 2.8L22.6 17l-2.8.8L19 20.6l-.8-2.8L15.4 17l2.8-.8L19 13z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  cloud: {
    label: "Cloud",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.3-1.8A4 4 0 0 0 7 18z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  java: {
    label: "Java",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M7 10h10v6a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4v-6z" stroke="currentColor" strokeWidth="2" />
        <path d="M17 12h1a2 2 0 0 1 0 4h-1" stroke="currentColor" strokeWidth="2" />
        <path d="M10 3c2 2-2 3 0 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  cs: {
    label: "CS",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M8 9l-3 3 3 3M16 9l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 19l4-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
};

export function CategoryBadge({ categoryKey }: { categoryKey: ProjectCategoryKey }) {
  const cfg = CATEGORY_MAP[categoryKey] ?? CATEGORY_MAP["cs"]; // fallback
  return (
    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 border border-white/10 text-white/80">
      <span className="text-white/80">{cfg.icon}</span>
      <span className="text-sm font-extrabold">{cfg.label}</span>
    </div>
  );
}

/* =========================
   Format helpers
========================= */
function formatTeamSize(teamSize?: number, fallback = 1) {
  const n = typeof teamSize === "number" ? teamSize : fallback;
  return `${n}명`;
}
function formatPeriod(period?: string) {
  return period ?? "-";
}

/* =========================
   Modal (ProjectPage)
========================= */
type ProjectMetaEx = ProjectMeta & {
  teamSize?: number;
  period?: string;
  links?: { demo?: string; github?: string };
  // MDX frontmatter에서 추가로 들어올 수 있는 필드들
  [key: string]: any; 
};

export default function ProjectPage({
  project,
  onClose,
}: {
  project: ProjectMetaEx | null;
  onClose: () => void;
}) {
  // Content는 MDX 컴포넌트입니다.
  const [detail, setDetail] = useState<{ meta: ProjectMetaEx; Content: any } | null>(null);

  useEffect(() => {
    let mounted = true;
    setDetail(null);

    if (!project) return;

    // getProjectDetail이 MDX 파일을 import해서 { meta, Content }를 반환한다고 가정
    getProjectDetail(project.slug)
      .then((res) => {
        if (mounted) {
          setDetail({
            // 기존 props(project)와 MDX의 frontmatter(res.meta)를 병합
            meta: { ...project, ...res.meta },
            Content: res.Content,
          });
        }
      })
      .catch((e) => {
        console.error("MDX Load Error:", e);
        // 에러 시 Content 없이 메타만이라도 유지하거나 null 처리
        if (mounted) setDetail(null);
      });

    return () => {
      mounted = false;
    };
  }, [project]);

  // detail이 로드되면 병합된 meta를 사용, 아니면 props로 받은 project 사용
  const meta = detail?.meta ?? project;

  const stackItems = useMemo(() => {
    if (!meta || !meta.tags) return [];
    return meta.tags
      .slice(0, 10)
      .map((t) => ({ name: t, url: techIconUrl(t) }))
      .filter((x) => !!x.url);
  }, [meta]);

  return (
    <Dialog.Root open={!!project} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px]" />

        <Dialog.Content
          className={[
            "fixed z-[110] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            "w-[min(820px,92vw)] max-h-[86vh] overflow-y-auto",
            "pf-card bg-[#0b1220]/95 backdrop-blur-2xl", // 배경을 조금 더 진하게 하여 코드 가독성 확보
            "p-10",
          ].join(" ")}
        >
          {meta && (
            <>
              <Dialog.Close
                className="pf-focus-ring absolute right-6 top-6 h-11 w-11 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 grid place-items-center"
                aria-label="Close"
              >
                <span className="text-white/70 text-2xl leading-none">×</span>
              </Dialog.Close>

              <div>
                <div className="flex items-center gap-3">
                  <CategoryBadge categoryKey={meta.categoryKey} />
                </div>

                <Dialog.Title className="mt-4 text-3xl font-black tracking-tight leading-snug">
                  {meta.title}
                </Dialog.Title>

                <div className="mt-6 text-white/55 text-sm font-bold">프로젝트 설명</div>
                <p className="mt-2 text-white/70 leading-7">{meta.summary}</p>
              </div>

              {/* 기술 스택, 인원 등 정보 섹션 */}
              <div className="mt-8">
                {/* ... (기존 코드와 동일) ... */}
                <div className="text-white/55 text-sm font-bold">기술 스택</div>

                <Tooltip.Provider delayDuration={80} skipDelayDuration={0}>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {stackItems.length === 0 ? (
                      <div className="text-white/50 text-sm">등록된 스택 아이콘이 없어요.</div>
                    ) : (
                      stackItems.map(({ name, url }) => (
                        <Tooltip.Root key={name}>
                          <Tooltip.Trigger asChild>
                            <button
                              type="button"
                              className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 grid place-items-center transition hover:bg-white/15 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-white/20"
                              aria-label={name}
                            >
                              <img
                                src={url!}
                                alt={name}
                                className="h-6 w-6 opacity-90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                                draggable={false}
                              />
                            </button>
                          </Tooltip.Trigger>
                          <Tooltip.Portal>
                            <Tooltip.Content
                              side="top"
                              align="center"
                              sideOffset={10}
                              className="z-[200] rounded-xl px-3 py-2 bg-black/70 border border-white/10 text-white/90 text-xs font-extrabold backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)] whitespace-nowrap"
                            >
                              {name}
                              <Tooltip.Arrow className="fill-white/10" />
                            </Tooltip.Content>
                          </Tooltip.Portal>
                        </Tooltip.Root>
                      ))
                    )}
                  </div>
                </Tooltip.Provider>

                <div className="mt-6 grid gap-4 sm:grid-cols-3 text-white/75">
                  <div>
                    <div className="text-white/55 text-sm font-bold">참여인원</div>
                    <div className="mt-2 text-lg font-extrabold">{formatTeamSize(meta.teamSize)}</div>
                  </div>
                  <div>
                    <div className="text-white/55 text-sm font-bold">기간</div>
                    <div className="mt-2 text-lg font-extrabold">{formatPeriod(meta.period)}</div>
                  </div>
                  <div>
                    <div className="text-white/55 text-sm font-bold">관련 링크</div>
                    <div className="mt-2 flex gap-4 text-lg font-extrabold">
                      {meta.links?.demo && (
                        <a
                          className="underline decoration-white/25 hover:decoration-white/60"
                          href={meta.links.demo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          사이트
                        </a>
                      )}
                      {meta.links?.github && (
                        <a
                          className="underline decoration-white/25 hover:decoration-white/60"
                          href={meta.links.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Github
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pf-divider" />

              {/* 🔹 상세 내용 (MDX 렌더링 영역) */}
              <div className="mt-10">
                <div className="text-2xl font-black mb-6">상세 내용</div>

                {!detail ? (
                  <div className="flex flex-col items-center justify-center py-10 text-white/40 animate-pulse">
                    <p>내용을 불러오고 있습니다...</p>
                  </div>
                ) : (
                  // 🔹 Tailwind Typography 적용
                  // prose-invert: 다크 모드용 (흰색 글씨)
                  // prose-pre:bg-[#1e1e1e]: 코드 블록 배경색 커스텀 (highlight.js 테마와 어울리게)
                  <article className="prose prose-invert max-w-none prose-p:text-white/80 prose-headings:text-white prose-a:text-blue-400 prose-code:text-pink-300 prose-pre:bg-[#0d1117] prose-pre:border prose-pre:border-white/10">
                    <detail.Content />
                  </article>
                )}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}