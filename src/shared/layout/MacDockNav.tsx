import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type TabId = "strengths" | "tech" | "projects" | "blog";

const TABS: { id: TabId; label: string }[] = [
  { id: "strengths", label: "핵심역량" },
  { id: "tech", label: "기술" },
  { id: "projects", label: "프로젝트" },
  { id: "blog", label: "블로그" },
];

function getTopMostSectionInView(ids: string[]) {
  const thresholdTop = 140;
  let best: { id: string; dist: number } | null = null;

  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    const dist = Math.abs(r.top - thresholdTop);

    if (r.bottom > thresholdTop && r.top < window.innerHeight) {
      if (!best || dist < best.dist) best = { id, dist };
    }
  }
  return (best?.id as TabId | undefined) ?? null;
}

export default function MacDockNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const isHome = loc.pathname === "/";
  const sectionIds = useMemo(() => TABS.map((t) => t.id), []);

  // ✅ 첫 화면에서는 하이라이트 없어야 해서 null
  const [active, setActive] = useState<TabId | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) return;

      const thresholdTop = 140;
      const topLine = window.scrollY + thresholdTop;

      const strengthsEl = document.getElementById("strengths");
      const blogEl = document.getElementById("blog");

      // 1) strengths 위(= 히어로 구간) → 활성 표시 없음
      if (strengthsEl && topLine < strengthsEl.offsetTop) {
        setActive(null);
        return;
      }

      // 2) blog 아래(교육/컨택) → blog 활성 유지
      if (blogEl && topLine > blogEl.offsetTop + blogEl.offsetHeight) {
        setActive("blog");
        return;
      }

      // 3) 그 외 → 화면에 잡히는 섹션 기준
      const inView = getTopMostSectionInView(sectionIds);
      if (inView) setActive(inView);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, sectionIds]);

  const go = (id: TabId) => {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
    } else {
      nav(`/#${id}`);
    }
  };

  return (
    <div className="pf-glass rounded-[26px] px-3.5 sm:px-5 py-2.5 flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-5 backdrop-blur-xl max-w-full justify-center">
      <div className="flex items-center gap-2 pr-2 shrink-0">
        <span className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-blue-500/90" />
        <span className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-emerald-400/90" />
        <span className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-yellow-300/95" />
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
        {TABS.map((t) => {
          const on = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={[
                "pf-focus-ring",
                "min-w-[72px] sm:min-w-[96px] px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[14px] sm:text-[16px] font-extrabold transition",
                on ? "bg-black/30 text-white" : "text-white/65 hover:text-white",
              ].join(" ")}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
