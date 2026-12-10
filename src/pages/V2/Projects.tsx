import { useEffect, useMemo, useState, type ComponentType } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { getAllProjects, getProjectDetail } from "../../features/projects/content";
import { techLabel } from "../../features/projects/tech";
import type { ProjectCategoryKey, ProjectMeta } from "../../features/projects/model";
import { Reveal } from "./motion";

const HIDE_IN_STACK = new Set(["git", "github", "markdown"]);
const CATEGORY_LABEL: Record<ProjectCategoryKey, string> = {
  ai: "AI",
  "full-stack": "Full-Stack",
  frontend: "Frontend",
  research: "Research",
  cloud: "Cloud",
  java: "Java",
  cs: "CS",
};

/** 대표 프로젝트는 배너가 있는 큰 카드로, 나머지는 한 줄 목록으로. 누르면 오른쪽에서 상세 시트가 열린다 */
export default function ProjectList() {
  const projects = useMemo(() => getAllProjects(), []);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const [showMore, setShowMore] = useState(false);
  const moreCount = others.filter((p) => p.more).length;
  const listed = showMore ? others : others.filter((p) => !p.more);
  const [selected, setSelected] = useState<ProjectMeta | null>(null);

  return (
    <>
      <div className="v2-band v2-cols2 v2-featured">
        {featured.map((p, i) => (
          <div key={p.slug} className="v2-cell">
            <Reveal delay={i * 0.08}>
              <button type="button" className="v2-feature" onClick={() => setSelected(p)}>
                {p.thumbnail && <img src={p.thumbnail} alt="" loading="lazy" />}
                <span className="v2-kicker">
                  {p.period} · {p.role}
                  {p.teamSize && p.teamSize > 1 ? `, ${p.teamSize}명` : ""}
                </span>
                <span className="v2-feature-title">
                  {p.title}
                  {p.status && <em>{p.status}</em>}
                </span>
                <span className="v2-feature-summary">{p.summary}</span>
                <span className="v2-feature-more">자세히 보기</span>
              </button>
            </Reveal>
          </div>
        ))}
      </div>

      <div className="v2-band v2-subhead">
        <h3>수업·개인 프로젝트</h3>
        <span>{others.length}개</span>
      </div>
      <ul className="v2-projects" id="v2-project-list">
        {listed.map((p, i) => (
          <li key={p.slug} className="v2-band">
            <Reveal delay={Math.min(i, 3) * 0.05}>
              <button type="button" className="v2-project sm" onClick={() => setSelected(p)}>
                <span className="v2-project-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="v2-project-main">
                  <span className="v2-project-title">{p.title}</span>
                  <span className="v2-project-summary">{p.summary}</span>
                </span>
                <span className="v2-project-meta">
                  <span>{p.period}</span>
                  <span>{p.role}</span>
                </span>
                <span className="v2-project-go" aria-hidden>
                  ↗
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      {moreCount > 0 && !showMore && (
        <div className="v2-band v2-more">
          <button type="button" onClick={() => setShowMore(true)} aria-controls="v2-project-list" aria-expanded={showMore}>
            더보기 <span>+{moreCount}</span>
          </button>
        </div>
      )}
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
