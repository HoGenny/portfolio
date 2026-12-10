import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * 포스핀 시뮬레이션 패널.
 * 왼쪽에는 보행 장면(보도, 횡단보도, 사람, 기둥)을 선으로, 오른쪽에는 같은 장면을
 * 전극 n개의 점으로 본 모습을 하프톤으로 그린다.
 * 사람과 기둥 같은 핵심 객체는 강조색, 길의 경계 같은 구조 정보는 잉크색 점으로 구분한다.
 * 점의 밝기는 넓이로, 그것도 몇 단계로만 표현한다. 패널 안의 점 개수는 슬라이더 값과 같다.
 */

const MIN = 60;
const MAX = 2000;
const LEVELS = 6;
const PRESETS = [
  { n: 60, label: "60", note: "Argus II" },
  { n: 600, label: "600" },
  { n: 2000, label: "2,000" },
];

const toN = (t: number) => Math.round(MIN * Math.pow(MAX / MIN, t));
const toT = (n: number) => Math.log(n / MIN) / Math.log(MAX / MIN);
const quantize = (v: number) => Math.round(v * (LEVELS - 1)) / (LEVELS - 1);

function captionFor(n: number) {
  if (n <= 100)
    return "실제 인공망막 Argus II의 전극은 60개입니다. 이만큼의 점으로는 무엇을 남길지 골라야 합니다. 제가 연구하는 질문입니다.";
  if (n <= 900) return "점이 줄어들수록 길의 경계 같은 구조 정보부터 흐려집니다.";
  return "전극이 충분하면 사람과 길의 경계가 모두 보입니다.";
}

/* ---------- 장면: 0~1 좌표로 정의해 어떤 크기에도 같은 모양 ---------- */

type Layer = "structure" | "object";
type Pt = readonly [number, number];

/** 소실점을 향하는 보도와 횡단보도, 오른쪽 건물 벽 */
function structurePath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const P = (x: number, y: number): Pt => [x * w, y * h];
  const line = (a: Pt, b: Pt) => {
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
  };
  ctx.beginPath();
  // 보도 양쪽 경계
  line(P(0.04, 1), P(0.44, 0.36));
  line(P(0.96, 1), P(0.56, 0.36));
  // 지평선
  line(P(0, 0.36), P(1, 0.36));
  // 오른쪽 건물 벽
  line(P(0.78, 0.04), P(0.78, 0.62));
  line(P(0.78, 0.04), P(1, 0.04));
  line(P(0.86, 0.14), P(0.86, 0.5));
  // 횡단보도 줄무늬 (가까울수록 넓게)
  for (const [y, t] of [
    [0.9, 0.035],
    [0.78, 0.028],
    [0.68, 0.022],
  ] as const) {
    const half = 0.42 * ((y - 0.36) / 0.64) + 0.06;
    for (let i = -2; i <= 2; i++) {
      const cx = 0.5 + (i * half) / 2.6;
      ctx.rect((cx - half / 8) * w, y * h, (half / 4) * w, t * h);
    }
  }
}

/** 걸어오는 사람과 길가의 기둥 */
function objectPath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.beginPath();
  // 사람: 머리 + 몸통 + 두 다리
  ctx.moveTo(0.655 * w, 0.44 * h);
  ctx.arc(0.62 * w, 0.44 * h, 0.035 * h, 0, Math.PI * 2);
  ctx.roundRect(0.595 * w, 0.49 * h, 0.05 * w, 0.17 * h, 0.02 * w);
  ctx.roundRect(0.598 * w, 0.64 * h, 0.018 * w, 0.14 * h, 0.008 * w);
  ctx.roundRect(0.624 * w, 0.64 * h, 0.018 * w, 0.14 * h, 0.008 * w);
  // 기둥
  ctx.roundRect(0.27 * w, 0.5 * h, 0.022 * w, 0.4 * h, 0.01 * w);
  ctx.moveTo(0.311 * w, 0.5 * h);
  ctx.ellipse(0.281 * w, 0.5 * h, 0.03 * w, 0.012 * h, 0, 0, Math.PI * 2);
}

type Colors = { ink: string; accent: string; line: string };

function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, layer: Layer | "line", colors?: Colors) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  if (layer === "line" && colors) {
    ctx.clearRect(0, 0, w, h);
    structurePath(ctx, w, h);
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.fillStyle = colors.ink;
    ctx.fill(); // 선은 넓이가 없어 횡단보도 줄무늬만 채워진다
    objectPath(ctx, w, h);
    ctx.fillStyle = colors.accent;
    ctx.globalAlpha = 0.14;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    return;
  }
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#fff";
  if (layer === "structure") {
    structurePath(ctx, w, h);
    ctx.lineWidth = Math.max(3, h * 0.022);
    ctx.stroke();
    ctx.fill();
  } else {
    objectPath(ctx, w, h);
    ctx.fill();
  }
}

/* ---------- 전극 배열 ---------- */

type Dot = { x: number; y: number; v: number; obj: boolean; d: number };
type Field = { dots: Dot[]; s: number; w: number; h: number };

function sampler(w: number, h: number, layer: Layer) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  const g = c.getContext("2d", { willReadFrequently: true })!;
  drawScene(g, w, h, layer);
  const img = g.getImageData(0, 0, c.width, c.height).data;
  const at = (x: number, y: number) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= c.width || iy >= c.height) return 0;
    return img[(iy * c.width + ix) * 4 + 3] / 255;
  };
  // 전극 하나가 덮는 넓이의 평균을 본다
  return (x: number, y: number, o: number) =>
    (at(x, y) * 2 + at(x - o, y - o) + at(x + o, y - o) + at(x - o, y + o) + at(x + o, y + o)) / 6;
}

function buildField(w: number, h: number, n: number): Field {
  const structure = sampler(w, h, "structure");
  const object = sampler(w, h, "object");

  // 벌집 격자: 칸 수를 n에 맞추고, 남는 칸은 중심에서 먼 모서리부터 뺀다
  const ROW = 0.866;
  // 점 하나가 차지하는 넓이는 s² × ROW 이므로 열 수는 √(n·ROW·w/h)
  const cols = Math.max(2, Math.round(Math.sqrt((n * ROW * w) / h)));
  const rows = Math.ceil(n / cols);
  const s = Math.min(w / (cols + 0.5), h / (rows * ROW + 0.134));
  const x0 = (w - (cols - 0.5) * s) / 2;
  const y0 = (h - (rows - 1) * s * ROW) / 2;
  const reach = Math.hypot(w / 2, h / 2);
  const o = s * 0.3;

  const dots: Dot[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * s + (r % 2 ? s / 2 : 0);
      const y = y0 + r * s * ROW;
      const ob = object(x, y, o);
      const st = structure(x, y, o) * 0.8;
      dots.push({ x, y, v: Math.max(ob, st), obj: ob >= st && ob > 0.05, d: Math.hypot(x - w / 2, y - h / 2) / reach });
    }
  }
  dots.sort((a, b) => a.d - b.d);
  dots.length = Math.min(dots.length, n);
  return { dots, s, w, h };
}

function drawField(ctx: CanvasRenderingContext2D, field: Field, alpha: number, appear: number, c: Colors) {
  const { dots, s } = field;
  const off = Math.max(0.6, s * 0.05);
  const TAU = Math.PI * 2;
  ctx.globalAlpha = alpha;
  for (const p of dots) {
    const local = Math.min(1, Math.max(0, (appear * 1.7 - p.d) / 0.7));
    if (local <= 0) continue;
    const e = 1 - Math.pow(1 - local, 3);
    const q = quantize(p.v);
    ctx.beginPath();
    if (q <= 0) {
      ctx.fillStyle = c.line;
      ctx.arc(p.x, p.y, off * e, 0, TAU);
    } else {
      // 넓이가 밝기에 비례하도록 반지름은 제곱근
      ctx.fillStyle = p.obj ? c.accent : c.ink;
      ctx.arc(p.x, p.y, s * 0.44 * Math.sqrt(q) * e, 0, TAU);
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const SWAP_MS = 380;

function setupCanvas(canvas: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export default function PhosphenePanel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<Field | null>(null);
  const prevRef = useRef<{ field: Field; at: number } | null>(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const startRef = useRef<number | null>(null);
  const rafRef = useRef(0);

  const reduceMotion = useReducedMotion();
  const [n, setN] = useState(MAX);
  const [layoutKey, setLayoutKey] = useState(0);

  const colors = useCallback((): Colors => {
    const cs = getComputedStyle(stageRef.current!);
    return {
      ink: cs.getPropertyValue("--ink").trim() || "#0c0c0c",
      accent: cs.getPropertyValue("--accent").trim() || "#2452ff",
      line: cs.getPropertyValue("--dot-off").trim() || "#cfccc3",
    };
  }, []);

  // 등장 애니메이션과 개수 전환이 끝날 때까지만 프레임을 돌린다
  const animate = useCallback(() => {
    if (rafRef.current) return;
    const tick = (now: number) => {
      rafRef.current = 0;
      const canvas = dotsRef.current;
      const field = fieldRef.current;
      if (!canvas || !field) return;
      const ctx = canvas.getContext("2d")!;
      const c = colors();
      const appear = reduceMotion ? 1 : startRef.current === null ? 0 : Math.min(1, (now - startRef.current) / 1400);
      const prev = reduceMotion ? null : prevRef.current;
      const k = prev ? Math.min(1, (now - prev.at) / SWAP_MS) : 1;
      ctx.clearRect(0, 0, field.w, field.h);
      if (prev && k < 1) drawField(ctx, prev.field, 1 - k, appear, c);
      drawField(ctx, field, k, appear, c);
      if (startRef.current !== null && (appear < 1 || k < 1)) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [colors, reduceMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const view = stage.querySelector<HTMLElement>(".v2-sim-view")!;
    const ro = new ResizeObserver(() => {
      const r = view.getBoundingClientRect();
      if (Math.round(r.width) === Math.round(sizeRef.current.w) && Math.round(r.height) === Math.round(sizeRef.current.h)) return;
      sizeRef.current = { w: r.width, h: r.height };
      setLayoutKey((k) => k + 1);
    });
    ro.observe(view);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && startRef.current === null) {
          startRef.current = performance.now();
          animate();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(stage);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [animate]);

  // 크기가 바뀌면 두 캔버스를 맞추고 왼쪽 원본 장면을 다시 그린다
  useEffect(() => {
    if (layoutKey === 0 || !sceneRef.current || !dotsRef.current) return;
    const { w, h } = sizeRef.current;
    drawScene(setupCanvas(sceneRef.current, w, h), w, h, "line", colors());
    setupCanvas(dotsRef.current, w, h);
  }, [layoutKey, colors]);

  useEffect(() => {
    if (layoutKey === 0) return;
    const { w, h } = sizeRef.current;
    const old = fieldRef.current;
    fieldRef.current = buildField(w, h, n);
    // 점 개수만 바뀐 경우에만 겹쳐서 넘어간다
    prevRef.current = old && old.w === w && old.h === h ? { field: old, at: performance.now() } : null;
    animate();
  }, [n, layoutKey, animate]);

  const t = toT(n);

  return (
    <figure className="v2-sim">
      <div ref={stageRef} className="v2-sim-stage">
        <div className="v2-sim-pane">
          <p className="v2-sim-label">원본 장면</p>
          <div className="v2-sim-view">
            <canvas ref={sceneRef} aria-hidden />
          </div>
        </div>
        <div className="v2-sim-pane">
          <p className="v2-sim-label">
            전극 <b>{n.toLocaleString()}</b>개로 본 장면
          </p>
          <div className="v2-sim-view">
            <canvas ref={dotsRef} role="img" aria-label={`보행 장면을 전극 ${n.toLocaleString()}개의 점으로 나타낸 모습`} />
          </div>
        </div>
      </div>
      <figcaption className="v2-sim-bar">
        <div>
          <ul className="v2-sim-legend">
            <li className="obj">핵심 객체 (사람, 기둥)</li>
            <li>구조 정보 (길의 경계, 횡단보도, 벽)</li>
          </ul>
          <p className="v2-sim-caption" aria-live="polite">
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
            aria-label="전극 개수"
            aria-valuetext={`${n.toLocaleString()}개`}
            style={{ "--p": `${t * 100}%` } as React.CSSProperties}
          />
          <div className="v2-presets">
            {PRESETS.map((p) => (
              <button
                key={p.n}
                type="button"
                aria-pressed={n === p.n}
                onClick={() => setN(p.n)}
                style={{ "--t": toT(p.n) } as React.CSSProperties}
              >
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
