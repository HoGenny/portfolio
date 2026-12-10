import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * 포스핀 시뮬레이션 패널.
 * 전극을 실제 배열처럼 벌집 격자로 놓고, 글자 밝기를 점의 '크기'로 표현한다(하프톤).
 * 패널 안의 점 개수는 슬라이더 값과 정확히 같다.
 */

const FONT = '"Pretendard Variable", Pretendard, -apple-system, "Apple SD Gothic Neo", sans-serif';
const MIN = 60;
const MAX = 2000;
const PRESETS = [
  { n: 60, label: "60", note: "Argus II" },
  { n: 600, label: "600" },
  { n: 2000, label: "2,000" },
];

const toN = (t: number) => Math.round(MIN * Math.pow(MAX / MIN, t));
const toT = (n: number) => Math.log(n / MIN) / Math.log(MAX / MIN);

function captionFor(n: number) {
  if (n <= 100) return "실제 인공망막 Argus II의 전극은 60개입니다. 이만큼의 점으로 무엇을 보여줘야 할까요? 제가 연구하는 질문입니다.";
  if (n <= 900) return "점이 줄어들수록 획이 뭉개지기 시작합니다.";
  return `점 ${n.toLocaleString()}개로 그린 제 이름입니다.`;
}

type Dot = { x: number; y: number; v: number; d: number; phase: number };
type Field = { dots: Dot[]; s: number };

function buildField(w: number, h: number, n: number, text: string): Field {
  // 1) 글자 마스크
  const mask = document.createElement("canvas");
  mask.width = Math.ceil(w);
  mask.height = Math.ceil(h);
  const m = mask.getContext("2d", { willReadFrequently: true })!;
  m.fillStyle = "#fff";
  m.textAlign = "center";
  m.textBaseline = "middle";
  m.font = `800 100px ${FONT}`;
  const ratio = m.measureText(text).width / 100;
  const size = Math.min(h * 0.66, (w * 0.8) / ratio);
  m.font = `800 ${size}px ${FONT}`;
  m.fillText(text, w / 2, h / 2 + size * 0.04);
  const img = m.getImageData(0, 0, mask.width, mask.height).data;
  const alphaAt = (x: number, y: number) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= mask.width || iy >= mask.height) return 0;
    return img[(iy * mask.width + ix) * 4 + 3] / 255;
  };

  // 2) 벌집 격자: 칸 수를 n에 맞추고, 남는 칸은 중심에서 먼 모서리부터 뺀다
  const ROW = 0.866;
  const cols = Math.max(2, Math.round(Math.sqrt((n * w) / (h * ROW))));
  const rows = Math.ceil(n / cols);
  const s = Math.min(w / (cols + 0.5), h / (rows * ROW + 0.134));
  const x0 = (w - (cols - 0.5) * s) / 2;
  const y0 = (h - (rows - 1) * s * ROW) / 2;
  const reach = Math.hypot(w / 2, h / 2);
  const o = s * 0.27;

  const dots: Dot[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * s + (r % 2 ? s / 2 : 0);
      const y = y0 + r * s * ROW;
      const v = (alphaAt(x, y) * 2 + alphaAt(x - o, y - o) + alphaAt(x + o, y - o) + alphaAt(x - o, y + o) + alphaAt(x + o, y + o)) / 6;
      dots.push({ x, y, v, d: Math.hypot(x - w / 2, y - h / 2) / reach, phase: Math.random() * Math.PI * 2 });
    }
  }
  dots.sort((a, b) => a.d - b.d);
  dots.length = Math.min(dots.length, n);
  return { dots, s };
}

function draw(
  ctx: CanvasRenderingContext2D,
  field: Field,
  w: number,
  h: number,
  appear: number, // 0→1 등장 진행도 (중심에서 바깥으로 퍼짐)
  time: number, // 초. 미세한 깜빡임용
  gaze: { x: number; y: number } | null,
) {
  ctx.clearRect(0, 0, w, h);
  const { dots, s } = field;
  const gazeR = Math.max(110, s * 5);
  const TAU = Math.PI * 2;

  // 빛 번짐(뒤) → 점(앞) 순서로 두 번 그린다
  for (let pass = 0; pass < 2; pass++) {
    for (const p of dots) {
      const local = Math.min(1, Math.max(0, (appear * 1.7 - p.d) / 0.7));
      if (local <= 0) continue;
      const e = 1 - Math.pow(1 - local, 3);

      let g = 0;
      if (gaze) {
        const dist = Math.hypot(p.x - gaze.x, p.y - gaze.y);
        if (dist < gazeR) g = Math.pow(1 - dist / gazeR, 2);
      }
      const v = Math.min(1, p.v * (0.94 + 0.06 * Math.sin(time * 1.6 + p.phase)) + g * 0.35);

      if (pass === 0) {
        if (v < 0.25) continue;
        ctx.globalAlpha = 0.16 * v * e;
        ctx.fillStyle = "#4f74ff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, s * (0.5 + 0.75 * v), 0, TAU);
        ctx.fill();
      } else {
        const lit = v > 0.06;
        const r = lit ? s * 0.47 * (0.2 + 0.8 * Math.pow(v, 0.75)) * e : Math.max(0.8, s * 0.055) * e;
        ctx.globalAlpha = lit ? 0.4 + 0.6 * v : 0.2;
        ctx.fillStyle = "#f5f7ff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, TAU);
        ctx.fill();
      }
    }
  }
  ctx.globalAlpha = 1;
}

export default function PhosphenePanel({ text }: { text: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<Field | null>(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const gazeRef = useRef<{ x: number; y: number } | null>(null);
  const startRef = useRef<number | null>(null); // 등장 시작 시각
  const visibleRef = useRef(false);
  const rafRef = useRef(0);

  const reduceMotion = useReducedMotion();
  const [n, setN] = useState(MAX);
  const [layoutKey, setLayoutKey] = useState(0);

  const paint = useCallback(
    (now: number) => {
      const ctx = canvasRef.current?.getContext("2d");
      const field = fieldRef.current;
      if (!ctx || !field) return;
      const { w, h } = sizeRef.current;
      const appear = reduceMotion ? 1 : startRef.current === null ? 0 : Math.min(1, (now - startRef.current) / 1600);
      draw(ctx, field, w, h, appear, reduceMotion ? 0 : now / 1000, gazeRef.current);
    },
    [reduceMotion],
  );

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    // 화면에 보이는 동안만 프레임을 돌린다
    const loop = (now: number) => {
      paint(now);
      rafRef.current = visibleRef.current && !reduceMotion ? requestAnimationFrame(loop) : 0;
    };

    const ro = new ResizeObserver(() => {
      const r = stage.getBoundingClientRect();
      if (Math.round(r.width) === Math.round(sizeRef.current.w) && Math.round(r.height) === Math.round(sizeRef.current.h)) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w: r.width, h: r.height };
      setLayoutKey((k) => k + 1);
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (startRef.current === null && entry.intersectionRatio >= 0.3) startRef.current = performance.now();
          if (!rafRef.current) rafRef.current = requestAnimationFrame(loop);
        }
      },
      { threshold: [0, 0.3] },
    );
    io.observe(stage);

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [paint, reduceMotion]);

  useEffect(() => {
    if (layoutKey === 0) return;
    let cancelled = false;
    (async () => {
      try {
        await document.fonts.load(`800 100px ${FONT}`, text);
      } catch {
        /* 시스템 폰트로 진행 */
      }
      if (cancelled) return;
      const { w, h } = sizeRef.current;
      fieldRef.current = buildField(w, h, n, text);
      paint(performance.now());
    })();
    return () => {
      cancelled = true;
    };
  }, [n, text, layoutKey, paint]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    gazeRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (reduceMotion) paint(performance.now());
  };
  const onPointerLeave = () => {
    gazeRef.current = null;
    if (reduceMotion) paint(performance.now());
  };

  const t = toT(n);

  return (
    <figure className="v2-panel">
      <div className="v2-panel-top">
        <span>Phosphene simulation</span>
        <span>전극 {MIN}–{MAX.toLocaleString()}</span>
      </div>
      <div ref={stageRef} className="v2-stage" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <canvas ref={canvasRef} aria-hidden />
      </div>
      <figcaption className="v2-panel-bar">
        <div className="v2-readout">
          <p className="v2-count">
            {n.toLocaleString()}
            <span>개의 점</span>
          </p>
          <p className="v2-panel-caption" aria-live="polite">
            {captionFor(n)}
          </p>
        </div>
        <div className="v2-control">
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={t}
            onChange={(e) => setN(toN(Number(e.target.value)))}
            aria-label="점 개수"
            aria-valuetext={`${n.toLocaleString()}개`}
            style={{ "--p": `${t * 100}%` } as React.CSSProperties}
          />
          <div className="v2-presets">
            {PRESETS.map((p) => (
              <button key={p.n} type="button" aria-pressed={n === p.n} onClick={() => setN(p.n)}>
                {p.label}
                {p.note && <small>{p.note}</small>}
              </button>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
