import { motion, type Variants } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** 화면에 들어올 때 한 번 떠오르는 블록 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** 섹션 시작: 빈 띠 → 선이 왼쪽에서 오른쪽으로 그어지고 라벨과 번호가 뒤따라 나온다 */
export function SectionHead({ id, title, no }: { id: string; title: string; no: string }) {
  const item: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.25 } } };
  return (
    <>
      <div className="v2-band v2-gap" />
      <motion.div className="v2-band v2-head" initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <motion.div
          className="v2-rule"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.3, ease: EASE } } }}
        />
        <motion.h2 id={id} className="v2-chip" variants={item}>
          {title}
        </motion.h2>
        <motion.span className="v2-head-no" variants={item}>
          {no}
        </motion.span>
      </motion.div>
    </>
  );
}

const words: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } } };
const word: Variants = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } };

/** 큰 문장: 단어가 한 개씩 아래에서 올라온다. mark: true인 조각은 강조 */
export function Words({ className, parts }: { className?: string; parts: { text: string; mark?: boolean }[] }) {
  return (
    <motion.p className={className} variants={words} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {parts.map((part, pi) => {
        const inner = part.text.split(" ").map((w, wi, arr) => (
          <span key={wi}>
            <span className="v2-w">
              <motion.span variants={word}>{w}</motion.span>
            </span>
            {wi < arr.length - 1 && " "}
          </span>
        ));
        return part.mark ? <mark key={pi}>{inner}</mark> : <span key={pi}>{inner}</span>;
      })}
    </motion.p>
  );
}
