import type { ReactNode } from "react";

/**
 * Isometric 3D model artwork for every dashboard card.
 * Pure inline SVG so it works with the static export, scales at any DPR and
 * stays tinted to each dashboard's gradient.
 */

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

type Pt = { x: number; y: number };
type Vec3 = [number, number, number];
type Tone = { top: string; right: string; left: string };
type Palette = { c0: string; c1: string };

const EDGE = "rgba(255,255,255,0.34)";

const GOLD: Tone = { top: "#FEF08A", right: "#F59E0B", left: "#B45309" };
const GOLD_DEEP: Tone = { top: "#FDE68A", right: "#D97706", left: "#92400E" };
const WHITE: Tone = { top: "#FFFFFF", right: "#E2E8F0", left: "#94A3B8" };
const INK: Tone = { top: "#475569", right: "#1E293B", left: "#0F172A" };

/* ------------------------------ projection ------------------------------ */

function iso(x: number, y: number, z: number): Pt {
  return { x: (x - y) * COS30, y: (x + y) * SIN30 - z };
}

function pts(list: Pt[]): string {
  return list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

function arcPts(
  x: number,
  y: number,
  z: number,
  r: number,
  a0: number,
  a1: number,
  steps = 12
): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    out.push(iso(x + r * Math.cos(a), y + r * Math.sin(a), z));
  }
  return out;
}

/* -------------------------------- colour -------------------------------- */

function hexToRgb(hex: string): [number, number, number] {
  const raw = hex.replace("#", "");
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const ch = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, "0");
  return `#${ch(r1 + (r2 - r1) * t)}${ch(g1 + (g2 - g1) * t)}${ch(
    b1 + (b2 - b1) * t
  )}`;
}

const lighten = (c: string, t: number) => mix(c, "#ffffff", t);
const darken = (c: string, t: number) => mix(c, "#050914", t);

function tone(base: string): Tone {
  return { top: lighten(base, 0.52), right: lighten(base, 0.1), left: darken(base, 0.36) };
}

/* ------------------------------- primitives ------------------------------ */

function Box({
  at,
  size,
  tone: t,
}: {
  at: Vec3;
  size: Vec3;
  tone: Tone;
}) {
  const [x, y, z] = at;
  const [dx, dy, dz] = size;
  const p = (a: number, b: number, c: number) => iso(x + a, y + b, z + c);
  return (
    <g>
      <polygon
        points={pts([p(0, dy, 0), p(dx, dy, 0), p(dx, dy, dz), p(0, dy, dz)])}
        fill={t.left}
      />
      <polygon
        points={pts([p(dx, 0, 0), p(dx, dy, 0), p(dx, dy, dz), p(dx, 0, dz)])}
        fill={t.right}
      />
      <polygon
        points={pts([p(0, 0, dz), p(dx, 0, dz), p(dx, dy, dz), p(0, dy, dz)])}
        fill={t.top}
        stroke={EDGE}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Plate({
  at,
  size,
  z = 0,
  fill,
  opacity = 1,
  stroke,
}: {
  at: [number, number];
  size: [number, number];
  z?: number;
  fill: string;
  opacity?: number;
  stroke?: string;
}) {
  const [x, y] = at;
  const [dx, dy] = size;
  const p = (a: number, b: number) => iso(x + a, y + b, z);
  return (
    <polygon
      points={pts([p(0, 0), p(dx, 0), p(dx, dy), p(0, dy)])}
      fill={fill}
      opacity={opacity}
      stroke={stroke}
      strokeWidth={1}
      strokeLinejoin="round"
    />
  );
}

function Cyl({
  at,
  r,
  h,
  tone: t,
}: {
  at: Vec3;
  r: number;
  h: number;
  tone: Tone;
}) {
  const [x, y, z] = at;
  const top = iso(x, y, z + h);
  const bot = iso(x, y, z);
  const rx = r * Math.SQRT2 * COS30;
  const ry = r * Math.SQRT2 * SIN30;
  const band = (f0: number, f1: number) => {
    const y0 = ry * Math.sqrt(Math.max(0, 1 - f0 * f0));
    const y1 = ry * Math.sqrt(Math.max(0, 1 - f1 * f1));
    return `M ${top.x + f0 * rx} ${top.y} L ${bot.x + f0 * rx} ${
      bot.y + y0
    } A ${rx} ${ry} 0 0 0 ${bot.x + f1 * rx} ${bot.y + y1} L ${
      top.x + f1 * rx
    } ${top.y} Z`;
  };
  return (
    <g>
      <path d={band(-1, 1)} fill={t.left} />
      <path d={band(-0.4, 1)} fill={t.right} />
      <path d={band(0.4, 1)} fill={lighten(t.right, 0.22)} />
      <ellipse
        cx={top.x}
        cy={top.y}
        rx={rx}
        ry={ry}
        fill={t.top}
        stroke={EDGE}
        strokeWidth={1}
      />
    </g>
  );
}

function CoinStack({
  at,
  r,
  h,
  count,
}: {
  at: Vec3;
  r: number;
  h: number;
  count: number;
}) {
  const [x, y, z] = at;
  const top = iso(x, y, z + (count - 1) * (h + 1.5) + h);
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Cyl
          key={i}
          at={[x, y, z + i * (h + 1.5)]}
          r={r}
          h={h}
          tone={i % 2 === 0 ? GOLD : GOLD_DEEP}
        />
      ))}
      <ellipse
        cx={top.x}
        cy={top.y}
        rx={r * 0.52 * Math.SQRT2 * COS30}
        ry={r * 0.52 * Math.SQRT2 * SIN30}
        fill="none"
        stroke="#B45309"
        strokeWidth={1.5}
        opacity={0.75}
      />
    </g>
  );
}

function WedgeFlat({
  at,
  r,
  a0,
  a1,
  fill,
}: {
  at: Vec3;
  r: number;
  a0: number;
  a1: number;
  fill: string;
}) {
  const [x, y, z] = at;
  return (
    <polygon points={pts([iso(x, y, z), ...arcPts(x, y, z, r, a0, a1)])} fill={fill} />
  );
}

function WedgeSolid({
  at,
  r,
  h,
  a0,
  a1,
  tone: t,
}: {
  at: Vec3;
  r: number;
  h: number;
  a0: number;
  a1: number;
  tone: Tone;
}) {
  const [x, y, z] = at;
  const topArc = arcPts(x, y, z + h, r, a0, a1);
  const botArc = arcPts(x, y, z, r, a0, a1);
  const cTop = iso(x, y, z + h);
  const cBot = iso(x, y, z);
  const last = topArc.length - 1;
  return (
    <g>
      <polygon points={pts([cTop, topArc[0], botArc[0], cBot])} fill={t.left} />
      <polygon
        points={pts([cTop, topArc[last], botArc[last], cBot])}
        fill={t.left}
      />
      <polygon points={pts([...topArc, ...botArc.reverse()])} fill={t.right} />
      <polygon
        points={pts([cTop, ...topArc])}
        fill={t.top}
        stroke={EDGE}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Ball({
  at,
  r,
  fill,
}: {
  at: Vec3;
  r: number;
  fill: string;
}) {
  const c = iso(at[0], at[1], at[2]);
  return (
    <g>
      <circle cx={c.x} cy={c.y} r={r} fill={darken(fill, 0.25)} />
      <circle cx={c.x - r * 0.12} cy={c.y - r * 0.12} r={r * 0.88} fill={fill} />
      <circle
        cx={c.x - r * 0.34}
        cy={c.y - r * 0.36}
        r={r * 0.3}
        fill="#ffffff"
        opacity={0.7}
      />
    </g>
  );
}

function Platform({ c1 }: Palette) {
  return (
    <g>
      <ellipse cx={0} cy={24} rx={172} ry={88} fill="#020617" opacity={0.16} />
      <ellipse cx={0} cy={18} rx={156} ry={78} fill="#020617" opacity={0.2} />
      <Box
        at={[-80, -80, -14]}
        size={[160, 160, 14]}
        tone={{
          top: mix(c1, "#ffffff", 0.2),
          right: darken(c1, 0.44),
          left: darken(c1, 0.6),
        }}
      />
      <Plate
        at={[-66, -66]}
        size={[132, 132]}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
      />
    </g>
  );
}

/* --------------------------------- scenes -------------------------------- */

function PaymentScene({ c0, c1 }: Palette) {
  const a = tone(c0);
  const b = tone(c1);
  return (
    <g>
      <Platform c0={c0} c1={c1} />

      <g className="dash-art-float">
        <Box at={[-72, -64, 76]} size={[20, 20, 20]} tone={a} />
      </g>

      <Box at={[26, -72, 0]} size={[20, 20, 24]} tone={b} />
      <Box at={[50, -72, 0]} size={[20, 20, 38]} tone={a} />

      <Plate at={[-50, -22]} size={[100, 60]} fill="#020617" opacity={0.22} />
      <g className="dash-art-float">
        <Box at={[-50, -22, 54]} size={[100, 60, 7]} tone={WHITE} />
        <Plate at={[-50, -22]} size={[100, 13]} z={61} fill="#0F172A" opacity={0.9} />
        <Box at={[-38, -2, 61]} size={[18, 13, 2]} tone={GOLD} />
        <Plate at={[-38, 18]} size={[38, 7]} z={61} fill="#94A3B8" opacity={0.8} />
        <Plate at={[6, 18]} size={[28, 7]} z={61} fill="#94A3B8" opacity={0.55} />
      </g>

      <CoinStack at={[46, 44, 0]} r={16} h={6} count={5} />
      <Ball at={[-96, 30, 58]} r={10} fill={lighten(c0, 0.3)} />
    </g>
  );
}

function ManufacturingScene({ c0, c1 }: Palette) {
  const a = tone(c0);
  const b = tone(c1);
  const smoke = iso(-44, -44, 88);
  const smoke2 = iso(-38, -40, 102);
  const smoke3 = iso(-30, -34, 118);
  return (
    <g>
      <Platform c0={c0} c1={c1} />

      <Cyl at={[-44, -44, 0]} r={24} h={62} tone={b} />
      <Cyl at={[-44, -44, 62]} r={9} h={14} tone={INK} />
      <circle cx={smoke.x} cy={smoke.y} r={6} fill="#ffffff" opacity={0.55} />
      <circle cx={smoke2.x} cy={smoke2.y} r={9} fill="#ffffff" opacity={0.35} />
      <circle cx={smoke3.x} cy={smoke3.y} r={12} fill="#ffffff" opacity={0.2} />
      <Cyl at={[6, -52, 0]} r={17} h={44} tone={a} />

      <g className="dash-art-float">
        <Cyl at={[56, -58, 74]} r={17} h={8} tone={a} />
      </g>

      <Box at={[-74, 6, 0]} size={[148, 26, 9]} tone={INK} />
      <Box at={[-66, 9, 9]} size={[18, 20, 13]} tone={a} />
      <Box at={[-32, 9, 9]} size={[18, 20, 19]} tone={b} />
      <Box at={[4, 9, 9]} size={[18, 20, 11]} tone={a} />
      <Box at={[38, 9, 9]} size={[18, 20, 15]} tone={b} />

      <Box at={[-66, 50, 0]} size={[18, 18, 24]} tone={b} />
      <Box at={[-44, 50, 0]} size={[18, 18, 38]} tone={a} />
      <Box at={[-22, 50, 0]} size={[18, 18, 18]} tone={b} />

      <Ball at={[68, 60, 52]} r={9} fill={lighten(c0, 0.3)} />
    </g>
  );
}

function SalesScene({ c0, c1 }: Palette) {
  const a = tone(c0);
  const b = tone(c1);
  return (
    <g>
      <Platform c0={c0} c1={c1} />

      <g className="dash-art-float">
        <Cyl at={[-70, -66, 84]} r={20} h={8} tone={a} />
        <WedgeFlat at={[-70, -66, 92]} r={20} a0={20} a1={200} fill={GOLD.top} />
      </g>

      <Box at={[-70, -58, 0]} size={[20, 20, 16]} tone={b} />
      <Box at={[-44, -58, 0]} size={[20, 20, 22]} tone={b} />
      <Box at={[-18, -58, 0]} size={[20, 20, 30]} tone={b} />

      <g className="dash-art-float">
        <Box at={[52, -62, 72]} size={[18, 18, 18]} tone={b} />
      </g>

      <Box at={[-70, 14, 0]} size={[20, 20, 24]} tone={b} />
      <Box at={[-44, 14, 0]} size={[20, 20, 36]} tone={a} />
      <Box at={[-18, 14, 0]} size={[20, 20, 50]} tone={b} />
      <Box at={[8, 14, 0]} size={[20, 20, 66]} tone={a} />
      <Box at={[34, 14, 0]} size={[20, 20, 86]} tone={a} />

      <CoinStack at={[56, 58, 0]} r={15} h={6} count={4} />
      <Ball at={[-96, 44, 50]} r={9} fill={lighten(c0, 0.3)} />
    </g>
  );
}

function FinanceScene({ c0, c1 }: Palette) {
  const a = tone(c0);
  const b = tone(c1);
  return (
    <g>
      <Platform c0={c0} c1={c1} />

      <Box at={[-72, -60, 0]} size={[64, 44, 9]} tone={WHITE} />
      <Box at={[-68, -56, 9]} size={[64, 44, 9]} tone={a} />
      <Box at={[-64, -52, 18]} size={[64, 44, 9]} tone={WHITE} />
      <Plate at={[-56, -44]} size={[40, 6]} z={27} fill="#94A3B8" opacity={0.85} />
      <Plate at={[-56, -34]} size={[28, 6]} z={27} fill="#CBD5E1" opacity={0.85} />

      <g className="dash-art-float">
        <Box at={[-84, 20, 84]} size={[18, 18, 18]} tone={b} />
      </g>

      <Cyl at={[34, -10, 0]} r={42} h={14} tone={INK} />
      <WedgeFlat at={[34, -10, 14]} r={42} a0={80} a1={200} fill={a.top} />
      <WedgeFlat at={[34, -10, 14]} r={42} a0={200} a1={330} fill={b.right} />
      <WedgeSolid at={[34, -10, 14]} r={42} h={10} a0={330} a1={440} tone={GOLD} />

      <Box at={[30, 44, 0]} size={[18, 18, 26]} tone={b} />
      <Box at={[54, 44, 0]} size={[18, 18, 40]} tone={a} />

      <CoinStack at={[-56, 46, 0]} r={16} h={6} count={5} />
      <Ball at={[86, -40, 60]} r={9} fill={lighten(c0, 0.3)} />
    </g>
  );
}

const SCENES: Record<string, (p: Palette) => ReactNode> = {
  "payment-analysis": PaymentScene,
  "manufacturing-efficiency": ManufacturingScene,
  "sales-performance": SalesScene,
  "finance-performance": FinanceScene,
};

export function DashboardArt({
  id,
  gradient,
  className = "",
}: {
  id: string;
  gradient: [string, string];
  className?: string;
}) {
  const [c0, c1] = gradient;
  const Scene = SCENES[id] ?? PaymentScene;
  return (
    <div aria-hidden="true" className={`relative h-full w-full ${className}`}>
      <div
        className="absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${lighten(c0, 0.4)} 0%, transparent 70%)`,
        }}
      />
      <svg
        viewBox="0 0 340 300"
        preserveAspectRatio="xMidYMid meet"
        className="relative h-full w-full overflow-visible"
      >
        <g transform="translate(170 172)">
          <Scene c0={c0} c1={c1} />
        </g>
      </svg>
    </div>
  );
}

export default DashboardArt;
