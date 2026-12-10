import {
  certificates,
  education,
  experience,
  news,
  profile,
  publications,
  research,
  researchInterests,
  skills,
  volunteering,
  type TimelineItem,
} from "../../content/profile";
import { useRef } from "react";
import { useActiveSection } from "../../shared/layout/useActiveSection";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import PhosphenePanel from "./PhosphenePanel";
import ProjectList from "./Projects";
import { Reveal, SectionHead, Words } from "./motion";
import "./v2.css";

function Hero() {
  return (
    <header className="v2-hero">
      <div className="v2-top">
        <div>
          <strong>{profile.nameKo}</strong>
          <span>{profile.shortRole}</span>
        </div>
        <nav aria-label="바로가기">
          <a className="v2-arrow" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="v2-arrow" href={profile.resumeUrl} download={profile.resumeFileName}>
            이력서
          </a>
        </nav>
      </div>
      <div>
        <div className="v2-hero-row">
          <p className="v2-tagline">
            안녕하세요. {profile.role}
            <br />
            {profile.shortRole}입니다.
          </p>
          <ul className="v2-latest" aria-label="최근 소식">
            {news.slice(0, 2).map((n) => (
              <li key={n.date + n.text}>
                <time>{n.date}</time>
                {n.text}
              </li>
            ))}
          </ul>
        </div>
        <h1 className="v2-name" lang="en">
          {profile.nameEn}
        </h1>
      </div>
    </header>
  );
}

function Research() {
  const featured = research.find((r) => r.featured);
  const others = research.filter((r) => !r.featured);

  return (
    <section aria-labelledby="research">
      <SectionHead id="research" title="연구" no="01" />
      <div className="v2-band v2-cell v2-cell-lg">
        <Words
          className="v2-lede"
          parts={[
            { text: "제한된 수의 빛 점만 볼 수 있는 인공망막 사용자에게 " },
            { text: "무엇을 얼마나 보여줄지", mark: true },
            { text: "를 연구합니다." },
          ]}
        />
      </div>

      <div className="v2-band v2-cell">
        <Reveal>
          <PhosphenePanel text={profile.nameKo} />
        </Reveal>
      </div>

      <ol className="v2-band v2-cols3">
        {researchInterests.map((r, i) => (
          <li key={r} className="v2-cell">
            <Reveal delay={i * 0.08}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {r}
            </Reveal>
          </li>
        ))}
      </ol>

      {featured && (
        <article className="v2-band v2-split">
          <div className="v2-cell">
            <Reveal className="v2-sticky">
              <p className="v2-kicker">
                <b>대표 연구</b> · {featured.type} · {featured.period}
              </p>
              <h3 className="v2-h3">{featured.title}</h3>
              <p className="v2-sub">iNES 연구실, 가천대학교 (지도교수 김정석 교수님)</p>
            </Reveal>
          </div>
          <dl className="v2-cell v2-details">
            {featured.details?.map((d) => (
              <Reveal key={d.label}>
                <dt>{d.label}</dt>
                <dd>
                  {d.label === "진행 단계" ? (
                    <ol className="v2-steps">
                      {d.text.split(" → ").map((s, i) => (
                        <li key={s} className={i === 0 ? "on" : undefined}>
                          {s}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    d.text
                  )}
                </dd>
              </Reveal>
            ))}
            {featured.tags && <p className="v2-keywords">{featured.tags.join(" · ")}</p>}
          </dl>
        </article>
      )}

      <div className="v2-band v2-cols2">
        {others.map((r, i) => (
          <article key={r.title} className="v2-cell">
            <Reveal delay={i * 0.08}>
              <p className="v2-kicker">{r.type}</p>
              <h3 className="v2-h3 sm">{r.title}</h3>
              <ul className="v2-lines">
                {r.bullets?.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section aria-labelledby="publications">
      <SectionHead id="publications" title="논문" no="02" />
      {publications.map((p) => (
        <article key={p.title} className="v2-band v2-split v2-pub">
          <div className="v2-cell">
            <Reveal className="v2-pub-meta">
              <time>{p.date}</time>
              {p.badges.map((b) => (
                <span key={b} className="v2-badge">
                  {b}
                </span>
              ))}
            </Reveal>
          </div>
          <div className="v2-cell">
            <Reveal>
              <h3 className="v2-h3" lang="en">
                {p.title}
              </h3>
              <p>
                {p.authors.map((a, i) => (
                  <span key={a.name}>
                    {i > 0 && ", "}
                    <span className={a.me ? "me" : undefined}>{a.name}</span>
                  </span>
                ))}
              </p>
              <p className="venue">
                {p.venue}
                {p.place && `, ${p.place}`}
              </p>
            </Reveal>
          </div>
        </article>
      ))}
    </section>
  );
}

function Projects() {
  return (
    <section aria-labelledby="projects">
      <SectionHead id="projects" title="프로젝트" no="03" />
      <div className="v2-band v2-cell v2-cell-lg">
        <Words className="v2-lede" parts={[{ text: "문제를 어떻게 풀었는지, 과정까지 기록했습니다." }]} />
      </div>
      <ProjectList />
    </section>
  );
}

/** 이력 섹션의 한 묶음: 왼쪽 큰 제목 + 오른쪽 목록 */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="v2-band v2-split">
      <div className="v2-cell">
        <Reveal className="v2-sticky">
          <h3 className="v2-h3">{title}</h3>
        </Reveal>
      </div>
      <div className="v2-cell">
        <Reveal className="v2-rows">{children}</Reveal>
      </div>
    </div>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <>
      {items.map((t) => (
        <div key={t.org + t.period} className="v2-row">
          <span className="v2-row-date">{t.period}</span>
          <div>
            <p className="v2-row-title">{t.org}</p>
            <p className="v2-row-sub">
              {t.role}
              {t.note && ` · ${t.note}`}
            </p>
            {t.bullets && (
              <ul className="v2-row-list">
                {t.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

function About() {
  return (
    <section aria-labelledby="about">
      <SectionHead id="about" title="이력" no="04" />
      <Block title="소식">
        {news.map((n) => (
          <div key={n.date + n.text} className="v2-row">
            <span className="v2-row-date">{n.date}</span>
            <p>{n.text}</p>
          </div>
        ))}
      </Block>
      <Block title="경력">
        <Timeline items={experience} />
      </Block>
      <Block title="학력">
        <Timeline items={education} />
      </Block>
      <Block title="기술">
        {skills.map((g) => (
          <div key={g.label} className="v2-row">
            <span className="v2-row-date">{g.label}</span>
            <p>{g.items.map((it) => it.name).join(", ")}</p>
          </div>
        ))}
      </Block>
      <Block title="자격증">
        <div className="v2-row">
          <span className="v2-row-date">{certificates.length}개</span>
          <p>{certificates.join(", ")}</p>
        </div>
      </Block>
      <Block title="봉사활동">
        <div className="v2-row">
          <span className="v2-row-date">{volunteering.period}</span>
          <div>
            <p className="v2-row-title">
              {volunteering.org}, {volunteering.title}
            </p>
            <p className="v2-row-sub">{volunteering.summary}</p>
            <ul className="v2-row-list">
              {volunteering.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>
      <div className="v2-band v2-gap" />
    </section>
  );
}

const SECTIONS = [
  { id: "research", label: "연구" },
  { id: "publications", label: "논문" },
  { id: "projects", label: "프로젝트" },
  { id: "about", label: "이력" },
  { id: "contact", label: "연락처" },
] as const;
const SECTION_IDS = SECTIONS.map((s) => s.id);

/** 히어로를 지나면 위에 떠오르는 섹션 메뉴. 지금 보고 있는 섹션이 채워진다 */
function SectionNav() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <nav className="v2-nav" data-show={active ? "" : undefined} aria-label="섹션">
      <a className="v2-nav-home" href="#top">
        {profile.nameKo}
      </a>
      <ul>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** 연락처: 아래로 내릴수록 CONTACT 글자가 위로 길게 자란다 */
function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <footer ref={ref} id="contact" className="v2-contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="v2-sr">
        연락처
      </h2>
      <motion.svg
        className="v2-contact-word"
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        aria-hidden
        style={{ scaleY: reduceMotion ? 1 : scaleY }}
      >
        <text x="6" y="197" textLength="988" lengthAdjust="spacingAndGlyphs" fontSize="264" fontWeight="800" fill="currentColor">
          CONTACT
        </text>
      </motion.svg>
      <div className="v2-contact-info">
        <a className="v2-mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <nav aria-label="링크">
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <a className="v2-arrow" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="v2-arrow" href={profile.resumeUrl} download={profile.resumeFileName}>
            이력서
          </a>
        </nav>
      </div>
      <p className="v2-copy">
        © 2026 {profile.nameKo} ({profile.nameEn})
      </p>
    </footer>
  );
}

export default function V2Page() {
  return (
    <div className="v2 v2-vars" id="top">
      <SectionNav />
      <div className="v2-frame">
        <Hero />
        <main>
          <Research />
          <Publications />
          <Projects />
          <About />
        </main>
      </div>
      <Contact />
    </div>
  );
}
