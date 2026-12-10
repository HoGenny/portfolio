import { useEffect, useMemo, useState, type ComponentType, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { getAllProjects, getProjectDetail } from "../../features/projects/content";
import { techLabel } from "../../features/projects/tech";
import type { ProjectCategoryKey, ProjectMeta } from "../../features/projects/model";
import { Reveal } from "./motion";

const HIDE_IN_STACK = new Set(["git", "github", "markdown"]);
const CATEGORY_LABEL: Record<ProjectCategoryKey, string> = {
  ai: "AI",
  "full-stack": "Full-Stack",
  cloud: "Cloud",
  java: "Java",
  cs: "CS",
};

/** 프로젝트 목록: 큰 제목이 한 줄씩. 누르면 오른쪽에서 상세 시트가 열린다 */
export default function ProjectList() {
  const projects = useMemo(() => getAllProjects(), []);
  const [selected, setSelected] = useState<ProjectMeta | null>(null);
  const [hovered, setHovered] = useState<ProjectMeta | null>(null);
  const reduceMotion = useReducedMotion();
  // 미리보기 이미지가 커서를 살짝 늦게 따라오도록 스프링을 건다
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <>
      <ul className="v2-projects" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
        {projects.map((p, i) => (
          <li key={p.slug} className="v2-band">
            <Reveal delay={Math.min(i, 3) * 0.06}>
            <button
              type="button"
              className="v2-project"
              onClick={() => setSelected(p)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p)}
            >
              <span className="v2-project-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="v2-project-main">
                <span className="v2-project-title">
                  {p.title}
                  {p.status && <em>{p.status}</em>}
                </span>
                <span className="v2-project-summary">{p.summary}</span>
                {p.thumbnail && <img className="v2-project-thumb" src={p.thumbnail} alt="" loading="lazy" />}
              </span>
              <span className="v2-project-meta">
                <span>{p.period}</span>
                <span>
                  {p.role}
                  {p.teamSize && p.teamSize > 1 ? `, ${p.teamSize}명` : ""}
                </span>
              </span>
              <span className="v2-project-go" aria-hidden>
                ↗
              </span>
            </button>
            </Reveal>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {hovered?.thumbnail && !selected && (
          <motion.div
            key="preview"
            className="v2-preview"
            aria-hidden
            style={{ left: reduceMotion ? x : sx, top: reduceMotion ? y : sy }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          >
            {/* 모든 이미지를 겹쳐 두고 투명도만 바꿔, 프로젝트를 옮겨 갈 때 깜빡이지 않게 한다 */}
            {projects
              .filter((p) => p.thumbnail)
              .map((p) => (
                <img key={p.slug} src={p.thumbnail} alt="" className={p.slug === hovered.slug ? "on" : undefined} />
              ))}
          </motion.div>
        )}
      </AnimatePresence>
      <ProjectSheet project={selected} onClose={() => setSelected(null)} />
    </>
  );
}

type Detail = { slug: string; Content: ComponentType };

function ProjectSheet({ project, onClose }: { project: ProjectMeta | null; onClose: () => void }) {
  const [detail, setDetail] = useState<Detail | null>(null);
  // 닫히는 동안에도 내용이 남아 있도록 마지막 프로젝트를 기억
  const [last, setLast] = useState<ProjectMeta | null>(null);
  if (project && project !== last) setLast(project);
  const meta = project ?? last;

  useEffect(() => {
    if (!project) return;
    let mounted = true;
    getProjectDetail(project.slug)
      .then((res) => mounted && setDetail({ slug: project.slug, Content: res.Content }))
      .catch((e) => console.error("MDX Load Error:", e));
    return () => {
      mounted = false;
    };
  }, [project]);

  const loaded = detail && meta && detail.slug === meta.slug ? detail : null;
  const stack = meta?.tags.filter((t) => !HIDE_IN_STACK.has(t)).map(techLabel) ?? [];

  return (
    <Dialog.Root open={!!project} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="v2-vars v2-sheet-overlay" />
        <Dialog.Content aria-describedby={undefined} className="v2-vars v2-sheet">
          {meta && (
            <>
              <div className="v2-sheet-bar">
                <span className="v2-chip">{CATEGORY_LABEL[meta.categoryKey] ?? meta.categoryKey}</span>
                <Dialog.Close className="v2-sheet-close">닫기</Dialog.Close>
              </div>
              {meta.thumbnail && <img className="v2-sheet-cover" src={meta.thumbnail} alt="" />}
              <Dialog.Title className="v2-sheet-title">{meta.title}</Dialog.Title>
              <p className="v2-sheet-summary">{meta.summary}</p>

              <dl className="v2-sheet-meta">
                <div>
                  <dt>역할</dt>
                  <dd>{meta.role ?? "-"}</dd>
                </div>
                <div>
                  <dt>인원</dt>
                  <dd>{meta.teamSize ?? 1}명</dd>
                </div>
                <div>
                  <dt>기간</dt>
                  <dd>{meta.period ?? "-"}</dd>
                </div>
                <div>
                  <dt>링크</dt>
                  <dd>
                    {meta.links?.appStore && (
                      <a className="v2-arrow" href={meta.links.appStore} target="_blank" rel="noreferrer">
                        App Store
                      </a>
                    )}
                    {meta.links?.demo && (
                      <a className="v2-arrow" href={meta.links.demo} target="_blank" rel="noreferrer">
                        사이트
                      </a>
                    )}
                    {meta.links?.github && (
                      <a className="v2-arrow" href={meta.links.github} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    )}
                    {!meta.links?.appStore && !meta.links?.demo && !meta.links?.github && "-"}
                  </dd>
                </div>
              </dl>
              {stack.length > 0 && <p className="v2-keywords">{stack.join(" · ")}</p>}

              <div className="v2-sheet-body">
                {!loaded ? (
                  <p className="v2-kicker">상세 내용을 불러오는 중입니다.</p>
                ) : (
                  <article className="prose max-w-none prose-headings:tracking-[-0.02em] prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-a:text-[var(--accent)] prose-pre:bg-[#0d1117]">
                    <loaded.Content />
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
