// /src/pages/Home/sections/Projects/ProjectsGridSection.tsx
import { useMemo, useState } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";

import { getAllProjects } from "../../../features/projects/content";
import type { ProjectCategoryKey, ProjectMeta } from "../../../features/projects/model";

import ProjectPage, { CategoryBadge, techIconUrl } from "./ProjectPage";

type ProjectMetaEx = ProjectMeta & {
  teamSize?: number;
  period?: string;
  links?: { demo?: string; github?: string };
};

type CategoryFilter = ProjectCategoryKey | "all";

const CATEGORY_ORDER: ProjectCategoryKey[] = ["ai", "full-stack", "java", "cloud", "cs"];
const CATEGORY_LABEL: Record<ProjectCategoryKey, string> = {
  ai: "AI",
  "full-stack": "Full-Stack",
  java: "Java",
  cloud: "Cloud",
  cs: "CS",
};

export default function ProjectsGridSection() {
  const allProjects = useMemo(() => getAllProjects() as ProjectMetaEx[], []);
  const [selected, setSelected] = useState<ProjectMetaEx | null>(null);
  const [active, setActive] = useState<CategoryFilter>("all");

  const counts = useMemo(() => {
    const base: Record<ProjectCategoryKey, number> = {
      ai: 0,
      "full-stack": 0,
      java: 0,
      cloud: 0,
      cs: 0,
    };
    for (const p of allProjects) base[p.categoryKey] = (base[p.categoryKey] ?? 0) + 1;
    return base;
  }, [allProjects]);

  const visibleKeys = useMemo(
    () => CATEGORY_ORDER.filter((k) => (counts[k] ?? 0) > 0),
    [counts]
  );

  const sortedAll = useMemo(() => {
    return allProjects
      .map((p, idx) => ({ p, idx }))
      .sort((a, b) => {
        const ra = CATEGORY_ORDER.indexOf(a.p.categoryKey);
        const rb = CATEGORY_ORDER.indexOf(b.p.categoryKey);
        const ar = ra === -1 ? Number.MAX_SAFE_INTEGER : ra;
        const br = rb === -1 ? Number.MAX_SAFE_INTEGER : rb;
        if (ar !== br) return ar - br;
        return a.idx - b.idx;
      })
      .map(({ p }) => p);
  }, [allProjects]);

  const projects = useMemo(() => {
    if (active === "all") return sortedAll;
    return sortedAll.filter((p) => p.categoryKey === active);
  }, [sortedAll, active]);

  return (
    <div>
      {/* ✅ 섹션 헤더: map 밖으로 빼야 "프로젝트 상세"가 정상 표시됨 */}
      <div className="pf-kicker">프로젝트 상세</div>
      <h2 className="pf-title">주요 프로젝트의 세부사항을 확인해보세요</h2>

      {/* ✅ 필터 */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={[
            "px-4 py-2 rounded-full border text-sm font-extrabold transition",
            active === "all"
              ? "bg-white/15 border-white/25 text-white"
              : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20",
          ].join(" ")}
        >
          전체 <span className="ml-1 text-white/60">({allProjects.length})</span>
        </button>

        {visibleKeys.map((key) => {
          const isOn = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={[
                "px-4 py-2 rounded-full border text-sm font-extrabold transition",
                isOn
                  ? "bg-white/15 border-white/25 text-white"
                  : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20",
              ].join(" ")}
            >
              {CATEGORY_LABEL[key]} <span className="ml-1 text-white/60">({counts[key] ?? 0})</span>
            </button>
          );
        })}

        <div className="ml-auto text-sm text-white/50 self-center">
          {active === "all" ? `총 ${allProjects.length}개` : `${projects.length}개 표시 중`}
        </div>
      </div>

      {/* ✅ 그리드 */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {projects.map((p) => {
          const stackItems = p.tags
            .slice(0, 10)
            .map((t) => ({ name: t, url: techIconUrl(t) }))
            .filter((x) => !!x.url);

          return (
            <button
              key={p.slug}
              onClick={() => setSelected(p)}
              className={[
                "pf-project-card p-10 text-left",
                "transition-all duration-200",
                "hover:bg-white/10 hover:border-white/20 hover:-translate-y-[2px]",
              ].join(" ")}
            >
              <div className="flex items-start justify-between">
                <CategoryBadge categoryKey={p.categoryKey} />
              </div>

              <div className="mt-6 text-2xl font-extrabold leading-snug">{p.title}</div>
              <p className="mt-4 text-white/55 leading-7">{p.summary}</p>

              <Tooltip.Provider delayDuration={80} skipDelayDuration={0}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {stackItems.map(({ name, url }) => (
                    <Tooltip.Root key={name}>
                      <Tooltip.Trigger asChild>
                        <span
                          className={[
                            "h-10 w-10 rounded-xl",
                            "bg-white/10 border border-white/10",
                            "grid place-items-center",
                            "transition",
                            "hover:bg-white/15 hover:border-white/20",
                          ].join(" ")}
                          aria-label={name}
                        >
                          <img
                            src={url!}
                            alt={name}
                            className="h-6 w-6 opacity-90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                            draggable={false}
                          />
                        </span>
                      </Tooltip.Trigger>

                      <Tooltip.Portal>
                        <Tooltip.Content
                          side="top"
                          align="center"
                          sideOffset={10}
                          className={[
                            "z-[200] rounded-xl px-3 py-2",
                            "bg-black/70 border border-white/10 text-white/90",
                            "text-xs font-extrabold",
                            "backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)]",
                            "whitespace-nowrap",
                          ].join(" ")}
                        >
                          {name}
                          <Tooltip.Arrow className="fill-white/10" />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  ))}
                </div>
              </Tooltip.Provider>
            </button>
          );
        })}
      </div>

      {/* ✅ 클릭하면 뜨는 모달 */}
      <ProjectPage project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
