import type { CSSProperties } from "react";

/* ── Shared LFC pixel palette ─────────────────────────────── */
export const PIXEL = {
  ink: "#12030a",
  ink2: "#1f0611",
  wine: "#2b0813",
  wine2: "#3c0c1b",
  wine3: "#561226",
  crimson: "#c1122c",
  red: "#e82342",
  pink: "#ff6b9d",
  rose: "#ff9eb4",
  cream: "#fbf5ee",
  paper: "#f6eee4",
  gold: "#f2cd7c",
  goldDark: "#c9923e",
  sage: "#8ed19a",
  sageDark: "#4f9b63",
  sageDeep: "#2c6b45",
  plum: "#c9a4c4",
  plumDark: "#7a3a70",
  skin: "#e8b48f",
  skinShadow: "#c98d69",
  white: "#ffffff",
} as const;

/* ── Pixel sprite renderer (grid strings → crisp SVG rects) ─ */
type SpriteProps = {
  rows: string[];
  palette: Record<string, string>;
  className?: string;
  style?: CSSProperties;
};

function PixelRects({
  rows,
  palette,
}: {
  rows: string[];
  palette: Record<string, string>;
}) {
  return (
    <>
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) => {
          const fill = palette[ch];
          if (!fill) return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1.03"
              height="1.03"
              fill={fill}
            />
          );
        })
      )}
    </>
  );
}

export function PixelSprite({ rows, palette, className, style }: SpriteProps) {
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <PixelRects rows={rows} palette={palette} />
    </svg>
  );
}

/* ── Pixel cat mascot ─────────────────────────────────────── */
const CAT_ROWS = [
  "..OO..............OO..",
  ".OWWO............OWWO.",
  ".OWPWO..........OWPWO.",
  ".OWWWO..........OWWWO.",
  "..OWWWOOOOOOOOOWWWWO..",
  "..OWWWWWWWWWWWWWWWWO..",
  ".OWWWWWWWWWWWWWWWWWWO.",
  ".OWWWEEWWWWWWWWEEWWWO.",
  ".OWWWEEWWWWWWWWEEWWWO.",
  ".OWWWWWWWWPPWWWWWWWWO.",
  "..OWWWWWWPWWPWWWWWWO..",
  "..OWWWWWWWWWWWWWWWWO..",
  "...OOOOOOOOOOOOOOOO...",
  "....OWWWWWWWWWWWWO....",
  "...OWWWWWWWWWWWWWWO...",
  "..OWWWOWWWWWWWWOWWWO..",
  "..OWWOOOOWWWWOOOOWWO..",
  "...OOO...OOOO...OOO...",
];

const CAT_PALETTE = {
  O: PIXEL.ink,
  W: PIXEL.cream,
  P: PIXEL.rose,
  E: PIXEL.ink,
};

export function PixelCat({ className, style }: { className?: string; style?: CSSProperties }) {
  return <PixelSprite rows={CAT_ROWS} palette={CAT_PALETTE} className={className} style={style} />;
}

/* ── Pixel crescent moon (lo-fi night sky) ────────────────── */
const MOON_ROWS = [
  "......OOOOO...",
  "....OOGGGYOO..",
  "...OGGYYYYO...",
  "..OGGYYYO.....",
  ".OGGYYYO......",
  ".OGGYYO.......",
  "OGGYYO........",
  "OGGYYO........",
  "OGGYYO........",
  "OGGYYO........",
  ".OGGYYO.......",
  ".OGGYYYO......",
  "..OGGYYYYO..O.",
  "...OGGGYYYYYO.",
  "....OOGGGYYOO.",
  "......OOOOO...",
];

const MOON_PALETTE = {
  O: "#c9923e",
  G: "#f2cd7c",
  Y: "#fff2c6",
};

export function PixelMoon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <PixelSprite
      rows={MOON_ROWS}
      palette={MOON_PALETTE}
      className={className}
      style={style}
    />
  );
}

/* ── Tiny peeking pixel cat (paws resting on rim) ─────────── */
const PEEK_CAT_ROWS = [
  "..OO........OO..",
  ".OWWO......OWWO.",
  ".OWPWO....OWPWO.",
  "..OWWOOOOOOWWO..",
  ".OWWWWWWWWWWWWO.",
  ".OWWEEWWWWEEWWO.",
  ".OWWWWWPPWWWWWO.",
  "..OWWWPWWPWWWO..",
  ".OWOOWWWWWWOOWO.",
  "OWPWOWWWWWOWPWOO",
  ".OO..OOOOOO..OO.",
];

export function PixelPeekingCat({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <PixelSprite
      rows={PEEK_CAT_ROWS}
      palette={CAT_PALETTE}
      className={className}
      style={style}
    />
  );
}

/* ── Pixel heart ──────────────────────────────────────────── */
const HEART_ROWS = [
  ".OO...OO.",
  "ORRO.ORRO",
  "ORRROORRO",
  "ORRRRRRRO",
  "ORRRRRRRO",
  ".ORRRRRO.",
  "..ORRRO..",
  "...ORO...",
  "....O....",
];

export function PixelHeart({ className }: { className?: string }) {
  return (
    <PixelSprite
      rows={HEART_ROWS}
      palette={{ O: PIXEL.ink, R: PIXEL.red }}
      className={className}
    />
  );
}

/* ── Pixel clouds ─────────────────────────────────────────── */
export function PixelCloud({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 128 42"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <g fill="currentColor">
        <rect x="4" y="30" width="120" height="8" />
        <rect x="0" y="34" width="128" height="6" />
        <rect x="12" y="24" width="98" height="8" />
        <rect x="24" y="18" width="72" height="8" />
        <rect x="38" y="12" width="40" height="8" />
        <rect x="50" y="6" width="16" height="8" />
        <rect x="22" y="28" width="12" height="6" />
        <rect x="96" y="22" width="18" height="8" />
      </g>
      <g fill="rgba(255, 255, 255, 0.35)">
        <rect x="50" y="8" width="16" height="4" />
        <rect x="40" y="14" width="12" height="4" />
        <rect x="26" y="20" width="20" height="4" />
        <rect x="14" y="26" width="16" height="4" />
        <rect x="98" y="24" width="14" height="4" />
      </g>
      <g fill="rgba(20, 4, 11, 0.25)">
        <rect x="8" y="38" width="112" height="4" />
        <rect x="0" y="36" width="128" height="2" />
      </g>
    </svg>
  );
}

/* ── Pixel sparkle / star ─────────────────────────────────── */
export function PixelSparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 15 15" className={className} aria-hidden="true" shapeRendering="crispEdges">
      <g fill="currentColor">
        <rect x="6" y="0" width="3" height="15" />
        <rect x="0" y="6" width="15" height="3" />
        <rect x="3" y="3" width="9" height="9" />
        <rect x="5" y="5" width="5" height="5" fill="rgba(255,255,255,0.55)" />
      </g>
    </svg>
  );
}

/* ── Pixel starfield sprinkle for section backgrounds ─────── */
export function PixelStars({ className = "" }: { className?: string }) {
  return (
    <div className={`pixel-stars ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

/* ── Pixel smiley / doodle faces ──────────────────────────── */
const DOODLE_BASE = [
  "......PPPP......",
  "....PP....PP....",
  "...P........P...",
  "..P..........P..",
  ".P............P.",
  ".P............P.",
  "P..............P",
  "P..............P",
  "P..............P",
  "P..............P",
  "P..............P",
  ".P............P.",
  ".P............P.",
  "..P..........P..",
  "...P........P...",
  "....PPPPPPPP....",
];

const DOODLE_SMILE = [
  "......PPPP......",
  "....PP....PP....",
  "...P........P...",
  "..P..........P..",
  ".P............P.",
  ".P..PP....PP..P.",
  "P...PP....PP...P",
  "P..............P",
  "P..............P",
  "P....P....P....P",
  "P.....PPPP.....P",
  ".P............P.",
  ".P............P.",
  "..P..........P..",
  "...P........P...",
  "....PPPPPPPP....",
];

const DOODLE_X = [
  "......PPPP......",
  "....PP....PP....",
  "...P........P...",
  "..P..........P..",
  ".P..P......P..P.",
  ".P...P....P...P.",
  "P.....P..P.....P",
  "P......PP......P",
  "P......PP......P",
  "P.....P..P.....P",
  "P....P....P....P",
  ".P..P......P..P.",
  ".P............P.",
  "..P..........P..",
  "...P........P...",
  "....PPPPPPPP....",
];

const DOODLE_TONGUE = [
  "......PPPP......",
  "....PP....PP....",
  "...P........P...",
  "..P..........P..",
  ".P............P.",
  ".P..PP....PP..P.",
  "P...PP....PP...P",
  "P..............P",
  "P......PP......P",
  "P.....PPPP.....P",
  "P.....PTTP.....P",
  ".P....PTTP....P.",
  ".P.....PP.....P.",
  "..P..........P..",
  "...P........P...",
  "....PPPPPPPP....",
];

const DOODLE_WINK = [
  "......PPPP......",
  "....PP....PP....",
  "...P........P...",
  "..P..........P..",
  ".P............P.",
  ".P..PP........P.",
  "P...PP.....PP..P",
  "P..........PP..P",
  "P..............P",
  "P....P....P....P",
  "P.....PPPP.....P",
  ".P............P.",
  ".P............P.",
  "..P..........P..",
  "...P........P...",
  "....PPPPPPPP....",
];

export function PixelDoodle({
  variant = "smile",
  className,
}: {
  variant?: "smile" | "x" | "tongue" | "wink";
  className?: string;
}) {
  const rows =
    variant === "x"
      ? DOODLE_X
      : variant === "tongue"
        ? DOODLE_TONGUE
        : variant === "wink"
          ? DOODLE_WINK
          : DOODLE_SMILE;
  return (
    <PixelSprite
      rows={rows}
      palette={{ P: "#1b0710" }}
      className={className}
    />
  );
}

/* Unused base kept for potential variants */
void DOODLE_BASE;

/* ── Pixel cherry-blossom tree ───────────────────────────── */
export function PixelTree({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 250"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* trunk */}
      <g fill="#3b1d25" stroke="#16050b" strokeWidth="3">
        <rect x="78" y="180" width="26" height="70" />
        <rect x="62" y="208" width="16" height="14" />
        <rect x="106" y="212" width="18" height="12" />
        <rect x="54" y="166" width="28" height="18" />
        <rect x="100" y="170" width="26" height="18" />
        <rect x="42" y="152" width="18" height="16" />
        <rect x="122" y="158" width="16" height="16" />
      </g>
      <g fill="#6b3b45">
        <rect x="84" y="188" width="6" height="58" />
        <rect x="94" y="196" width="4" height="38" />
        <rect x="66" y="172" width="18" height="4" />
        <rect x="104" y="178" width="16" height="4" />
      </g>
      <g fill="#241016">
        <rect x="98" y="186" width="6" height="60" />
        <rect x="62" y="214" width="10" height="4" />
        <rect x="110" y="218" width="12" height="4" />
      </g>
      {/* canopy silhouette */}
      <g fill="#45112d">
        <rect x="52" y="24" width="76" height="16" />
        <rect x="36" y="40" width="108" height="18" />
        <rect x="20" y="58" width="140" height="30" />
        <rect x="8" y="88" width="164" height="48" />
        <rect x="18" y="136" width="144" height="22" />
        <rect x="34" y="158" width="112" height="16" />
        <rect x="58" y="174" width="64" height="12" />
      </g>
      {/* mid foliage clumps */}
      <g fill="#6d2450">
        <rect x="58" y="28" width="60" height="12" />
        <rect x="42" y="44" width="46" height="12" />
        <rect x="98" y="46" width="38" height="12" />
        <rect x="28" y="64" width="48" height="18" />
        <rect x="88" y="66" width="54" height="18" />
        <rect x="16" y="94" width="46" height="24" />
        <rect x="100" y="94" width="58" height="30" />
        <rect x="34" y="128" width="44" height="18" />
        <rect x="92" y="130" width="50" height="16" />
        <rect x="52" y="158" width="42" height="14" />
      </g>
      {/* highlight blocks */}
      <g fill="#9b3a6c">
        <rect x="66" y="34" width="28" height="6" />
        <rect x="48" y="50" width="24" height="6" />
        <rect x="112" y="52" width="18" height="6" />
        <rect x="34" y="70" width="30" height="8" />
        <rect x="96" y="72" width="30" height="8" />
        <rect x="22" y="100" width="26" height="10" />
        <rect x="108" y="102" width="32" height="10" />
        <rect x="42" y="134" width="24" height="8" />
        <rect x="98" y="136" width="28" height="8" />
        <rect x="58" y="162" width="20" height="6" />
      </g>
      <g fill="#c95b90">
        <rect x="70" y="36" width="12" height="4" />
        <rect x="52" y="52" width="10" height="4" />
        <rect x="38" y="72" width="12" height="4" />
        <rect x="102" y="74" width="14" height="4" />
        <rect x="114" y="104" width="14" height="4" />
        <rect x="46" y="136" width="10" height="4" />
      </g>
      {/* blossoms */}
      <g fill={PIXEL.rose}>
        <rect x="46" y="84" width="6" height="6" />
        <rect x="80" y="60" width="6" height="6" />
        <rect x="122" y="86" width="6" height="6" />
        <rect x="66" y="116" width="6" height="6" />
        <rect x="108" y="124" width="6" height="6" />
        <rect x="90" y="150" width="6" height="6" />
        <rect x="34" y="112" width="6" height="6" />
      </g>
      <g fill={PIXEL.gold}>
        <rect x="62" y="92" width="4" height="4" />
        <rect x="98" y="84" width="4" height="4" />
        <rect x="138" y="116" width="4" height="4" />
        <rect x="78" y="142" width="4" height="4" />
        <rect x="48" y="146" width="4" height="4" />
      </g>
    </svg>
  );
}

/* ── Pixel builder — left (cap, dark hoodie) ──────────────── */
export function PixelBuilderLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 118"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="10" y="110" width="122" height="6" fill="rgba(0,0,0,0.4)" />
      {/* crossed legs */}
      <path
        d="M22 86h44v8h16v12H16v-8h6z"
        fill="#22070f"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path
        d="M64 84h38v8h20v12H54v-8h10z"
        fill="#310a17"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      {/* shoes */}
      <path
        d="M14 100h26v10H10v-4h4z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="10" y="106" width="30" height="4" fill={PIXEL.crimson} />
      <path
        d="M100 96h24v10h-30v-4h6z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="94" y="102" width="30" height="4" fill={PIXEL.crimson} />
      {/* torso hoodie */}
      <path
        d="M48 42h28l10 8h8v38l-8 10H36l-8-12V58l8-8h12z"
        fill="#2d0a16"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path
        d="M40 42h44v14H40z"
        fill="#461022"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="56" y="72" width="26" height="8" fill="#22070f" />
      <rect x="58" y="46" width="3" height="14" fill={PIXEL.gold} />
      <rect x="68" y="46" width="3" height="12" fill={PIXEL.gold} />
      {/* arm */}
      <path
        d="M36 58h16v10h22v12H34z"
        fill="#260912"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="34" y="76" width="10" height="8" fill={PIXEL.crimson} />
      {/* neck + head */}
      <rect x="58" y="34" width="14" height="10" fill={PIXEL.skinShadow} />
      <path
        d="M48 14h30v12h4v12H50v-4h-8V24h6z"
        fill={PIXEL.skin}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="42" y="24" width="8" height="8" fill={PIXEL.skin} stroke={PIXEL.ink} strokeWidth="2" />
      {/* hair */}
      <path d="M42 16h12v20H44z" fill="#4c1a2f" />
      <path d="M50 12h14v6H50z" fill="#4c1a2f" />
      <path d="M78 22h6v10h-6z" fill="#4c1a2f" />
      {/* cap */}
      <path
        d="M44 6h36v12H44z"
        fill="#7d1730"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="48" y="4" width="24" height="4" fill="#a82446" />
      <path
        d="M78 14h22v8H78z"
        fill="#5b0e22"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="76" y="12" width="6" height="4" fill="#a82446" />
      {/* face */}
      <rect x="70" y="26" width="4" height="4" fill={PIXEL.ink} />
      <rect x="72" y="26" width="2" height="2" fill={PIXEL.cream} />
      <rect x="70" y="21" width="8" height="2" fill="#4c1a2f" />
      <rect x="68" y="32" width="6" height="2" fill={PIXEL.red} opacity=".6" />
      <rect x="78" y="34" width="4" height="2" fill={PIXEL.ink} />
      {/* laptop */}
      <path
        d="M82 58l32 6v26l-32-6z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path d="M87 64l22 4v16l-22-4z" fill={PIXEL.cream} />
      <path
        d="M98 68l2 5 4-1-2 4 3 3-5 0-2 4-2-4-5 0 3-3-2-4 4 1z"
        fill={PIXEL.red}
      />
      <rect x="84" y="88" width="30" height="4" fill={PIXEL.plum} opacity=".7" />
      <path
        d="M68 92h44v7H68z"
        fill="#22070f"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="82" y="94" width="18" height="3" fill={PIXEL.gold} opacity=".55" />
    </svg>
  );
}

/* ── Pixel builder — right (long hair, cream hoodie) ──────── */
export function PixelBuilderRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 118"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect x="10" y="110" width="122" height="6" fill="rgba(0,0,0,0.4)" />
      {/* crossed legs */}
      <path
        d="M58 86h40v8h24v12H48v-8h10z"
        fill="#290913"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path
        d="M22 88h44v8h16v10H14v-8h8z"
        fill="#350c19"
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      {/* shoes */}
      <path
        d="M10 100h24v10H6v-4h4z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="6" y="106" width="28" height="4" fill={PIXEL.rose} />
      <path
        d="M96 98h26v10H94v-4h2z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="94" y="104" width="28" height="4" fill={PIXEL.rose} />
      {/* torso cream hoodie */}
      <path
        d="M44 44h34l10 8h8v38l-8 10H34l-8-12V60l8-8h10z"
        fill={PIXEL.paper}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path d="M38 44h44v16H38z" fill={PIXEL.cream} stroke={PIXEL.ink} strokeWidth="2" />
      <path d="M50 78h30v10H50z" fill="#e4d2c8" />
      <rect x="52" y="50" width="3" height="16" fill={PIXEL.crimson} />
      <rect x="64" y="50" width="3" height="14" fill={PIXEL.crimson} />
      {/* arm reaching laptop */}
      <path
        d="M44 62h-8v10H14v12h38z"
        fill={PIXEL.cream}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <rect x="10" y="78" width="10" height="8" fill={PIXEL.rose} />
      {/* laptop */}
      <path
        d="M12 62l36-4v30l-36 4z"
        fill={PIXEL.plum}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      <path d="M18 68l24-3v20l-24 3z" fill="#b78fb4" />
      <path
        d="M30 70l2 5 5-1-3 4 3 4-5-1-2 5-2-5-5 1 3-4-3-4 5 1z"
        fill={PIXEL.gold}
      />
      <path d="M10 94l42-4v7l-42 4z" fill="#22070f" stroke={PIXEL.ink} strokeWidth="2" />
      <rect x="20" y="95" width="18" height="3" fill={PIXEL.rose} opacity=".6" />
      {/* neck + head */}
      <rect x="60" y="36" width="14" height="10" fill={PIXEL.skinShadow} />
      <path
        d="M56 18h26v12h2v10H58v-2h-8V28h6z"
        fill={PIXEL.skin}
        stroke={PIXEL.ink}
        strokeWidth="2"
      />
      {/* hair — long plum waves */}
      <path
        d="M46 12h38v10h10v14h8v18h6v20h-10v10h-8v8h-14v-8h6v-14h-8v-14h-8v-10h-10v-14h-8V18h6z"
        fill="#5d2747"
      />
      <path d="M52 8h30v8H52z" fill="#843a66" />
      <path d="M44 20h12v18H44z" fill="#5d2747" />
      <path d="M84 22h10v16h6v14h-8v12h-8v14h-8v-8h4V56h4V40h4z" fill="#7c3860" />
      <path d="M88 26h8v12h4v14h-6v12h-6V52h4V40h-4z" fill="#a65982" />
      <path d="M48 22h8v12h-8z" fill="#a65982" />
      <path d="M58 10h20v4H58z" fill="#c47aa0" />
      <rect x="84" y="44" width="4" height="18" fill={PIXEL.rose} opacity=".6" />
      <rect x="94" y="70" width="4" height="16" fill={PIXEL.gold} opacity=".6" />
      {/* face */}
      <rect x="58" y="32" width="4" height="4" fill={PIXEL.ink} />
      <rect x="58" y="32" width="2" height="2" fill={PIXEL.cream} />
      <rect x="56" y="28" width="8" height="2" fill="#3c1a30" />
      <rect x="60" y="38" width="6" height="2" fill={PIXEL.red} opacity=".55" />
      <rect x="55" y="39" width="4" height="2" fill={PIXEL.ink} />
    </svg>
  );
}

/* ── Pixel desk scene (features + footer bottom) ────────── */
export function PixelDeskScene({
  className,
  idPrefix = "px-desk",
}: {
  className?: string;
  idPrefix?: string;
}) {
  return (
    <svg
      viewBox="0 0 920 330"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <defs>
        <linearGradient id={`${idPrefix}-monitor`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#431226" />
          <stop offset="100%" stopColor="#1f0711" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-poster`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7b1f3f" />
          <stop offset="100%" stopColor="#2a0814" />
        </linearGradient>
      </defs>

      {/* glowing perspective floor grid */}
      <g stroke={PIXEL.sage} strokeWidth="2" opacity="0.38">
        <path d="M0 268H920" />
        <path d="M0 282H920" />
        <path d="M0 300H920" />
        <path d="M0 324H920" />
        <path d="M460 232L-120 330" />
        <path d="M460 232L100 330" />
        <path d="M460 232L260 330" />
        <path d="M460 232L390 330" />
        <path d="M460 232L460 330" />
        <path d="M460 232L530 330" />
        <path d="M460 232L660 330" />
        <path d="M460 232L820 330" />
        <path d="M460 232L1040 330" />
      </g>
      <ellipse cx="460" cy="260" rx="320" ry="34" fill={PIXEL.rose} opacity="0.07" />

      {/* desk */}
      <rect x="150" y="196" width="620" height="10" fill="#c9a4c4" />
      <rect x="138" y="188" width="644" height="10" fill={PIXEL.paper} stroke={PIXEL.ink} strokeWidth="3" />
      <rect x="138" y="190" width="644" height="4" fill={PIXEL.cream} />
      <rect x="166" y="204" width="20" height="90" fill="#8f5a80" stroke={PIXEL.ink} strokeWidth="3" />
      <rect x="734" y="204" width="20" height="90" fill="#8f5a80" stroke={PIXEL.ink} strokeWidth="3" />
      <rect x="186" y="244" width="548" height="8" fill="#6d3f64" stroke={PIXEL.ink} strokeWidth="2" />

      {/* monitors */}
      {/* left: code editor */}
      <g>
        <rect x="212" y="72" width="124" height="104" fill={PIXEL.ink} stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="220" y="80" width="108" height="82" fill="#230915" />
        <rect x="220" y="80" width="108" height="10" fill="#3c1224" />
        <rect x="224" y="83" width="4" height="4" fill={PIXEL.red} />
        <rect x="231" y="83" width="4" height="4" fill={PIXEL.gold} />
        <rect x="238" y="83" width="4" height="4" fill={PIXEL.sage} />
        <rect x="226" y="96" width="26" height="4" fill={PIXEL.pink} />
        <rect x="256" y="96" width="40" height="4" fill={PIXEL.sage} opacity=".85" />
        <rect x="234" y="104" width="18" height="4" fill={PIXEL.gold} />
        <rect x="256" y="104" width="46" height="4" fill={PIXEL.plum} opacity=".8" />
        <rect x="234" y="112" width="34" height="4" fill={PIXEL.rose} opacity=".85" />
        <rect x="272" y="112" width="20" height="4" fill={PIXEL.sage} opacity=".7" />
        <rect x="226" y="120" width="22" height="4" fill={PIXEL.sage} opacity=".8" />
        <rect x="252" y="120" width="52" height="4" fill={PIXEL.cream} opacity=".5" />
        <rect x="234" y="128" width="38" height="4" fill={PIXEL.pink} opacity=".8" />
        <rect x="226" y="136" width="16" height="4" fill={PIXEL.gold} opacity=".8" />
        <rect x="246" y="136" width="44" height="4" fill={PIXEL.plum} opacity=".7" />
        <rect x="234" y="144" width="30" height="4" fill={PIXEL.sage} opacity=".75" />
        <rect x="268" y="144" width="26" height="4" fill={PIXEL.rose} opacity=".7" />
        <rect x="262" y="176" width="24" height="8" fill="#3a1428" />
        <rect x="250" y="184" width="48" height="5" fill="#2b0d1b" />
      </g>
      {/* center: LFC build screen */}
      <g>
        <rect x="346" y="34" width="228" height="140" fill={PIXEL.ink} stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="354" y="42" width="212" height="122" fill="#200812" />
        <rect x="354" y="42" width="212" height="12" fill="#3a1224" />
        <rect x="358" y="46" width="5" height="5" fill={PIXEL.red} />
        <rect x="366" y="46" width="5" height="5" fill={PIXEL.gold} />
        <rect x="374" y="46" width="5" height="5" fill={PIXEL.sage} />
        <rect x="360" y="60" width="42" height="98" fill="#2b0c18" />
        <rect x="364" y="66" width="30" height="4" fill={PIXEL.gold} />
        <rect x="364" y="74" width="22" height="4" fill={PIXEL.rose} opacity=".8" />
        <rect x="364" y="82" width="28" height="4" fill={PIXEL.sage} opacity=".8" />
        <rect x="364" y="90" width="18" height="4" fill={PIXEL.plum} />
        <rect x="364" y="98" width="26" height="4" fill={PIXEL.pink} opacity=".8" />
        <rect x="364" y="106" width="20" height="4" fill={PIXEL.gold} opacity=".7" />
        <rect x="364" y="114" width="28" height="4" fill={PIXEL.sage} opacity=".7" />
        <rect x="364" y="122" width="16" height="4" fill={PIXEL.rose} />
        <rect x="408" y="58" width="152" height="100" fill={`url(#${idPrefix}-poster)`} />
        <rect x="412" y="62" width="144" height="92" fill="none" stroke="#d28ba1" strokeWidth="2" opacity=".5" />
        <text
          x="484"
          y="94"
          textAnchor="middle"
          className="pixel-desk-title"
        >
          LOVE FOR
        </text>
        <text
          x="484"
          y="114"
          textAnchor="middle"
          className="pixel-desk-title pixel-desk-title--accent"
        >
          CODE 2.0
        </text>
        <rect x="428" y="126" width="112" height="10" fill={PIXEL.sage} />
        <rect x="462" y="140" width="44" height="4" fill={PIXEL.gold} />
        <path
          d="M524 66l2 5 5-1-2 4 3 3-5 0-2 5-2-5-5 0 3-3-2-4 5 1z"
          fill={PIXEL.gold}
        />
        <rect x="436" y="174" width="42" height="8" fill="#3a1428" />
        <rect x="418" y="182" width="78" height="6" fill="#2b0d1b" />
      </g>
      {/* right: ID card / assets */}
      <g>
        <rect x="598" y="64" width="128" height="112" fill={PIXEL.ink} stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="606" y="72" width="112" height="96" fill="#f0e4da" />
        <rect x="614" y="80" width="46" height="58" fill={PIXEL.plumDark} />
        <rect x="624" y="90" width="24" height="20" fill={PIXEL.skin} />
        <rect x="622" y="86" width="28" height="8" fill="#3a1828" />
        <rect x="620" y="116" width="34" height="20" fill={PIXEL.cream} />
        <rect x="668" y="82" width="42" height="6" fill={PIXEL.ink} />
        <rect x="668" y="94" width="32" height="4" fill="#7b4a55" />
        <rect x="668" y="104" width="38" height="4" fill="#7b4a55" />
        <rect x="668" y="114" width="24" height="4" fill="#7b4a55" />
        <rect x="614" y="146" width="96" height="14" fill={PIXEL.ink} />
        <rect x="620" y="150" width="26" height="4" fill={PIXEL.rose} />
        <rect x="654" y="150" width="44" height="4" fill={PIXEL.cream} opacity=".6" />
        <rect x="648" y="176" width="28" height="8" fill="#3a1428" />
        <rect x="636" y="184" width="52" height="5" fill="#2b0d1b" />
        <path d="M620 128l2 4 4 0 3 3-3 2-4 0-2 5-2-5-4 0-3-2 3-3 4 0z" fill={PIXEL.red} />
      </g>

      {/* desk items */}
      {/* book stack + cat */}
      <rect x="166" y="172" width="72" height="8" fill={PIXEL.crimson} stroke={PIXEL.ink} strokeWidth="2" />
      <rect x="172" y="164" width="62" height="8" fill={PIXEL.plum} stroke={PIXEL.ink} strokeWidth="2" />
      <rect x="178" y="156" width="52" height="8" fill={PIXEL.gold} stroke={PIXEL.ink} strokeWidth="2" />
      <g transform="translate(180 126) scale(1.9)">
        <PixelRects rows={CAT_ROWS} palette={CAT_PALETTE} />
      </g>
      {/* keyboard */}
      <rect x="404" y="182" width="108" height="10" fill="#2a0b17" stroke={PIXEL.ink} strokeWidth="2" />
      <g fill={PIXEL.rose} opacity=".55">
        <rect x="410" y="185" width="8" height="3" />
        <rect x="422" y="185" width="8" height="3" />
        <rect x="434" y="185" width="8" height="3" />
        <rect x="446" y="185" width="8" height="3" />
        <rect x="458" y="185" width="8" height="3" />
        <rect x="470" y="185" width="8" height="3" />
        <rect x="482" y="185" width="8" height="3" />
        <rect x="494" y="185" width="12" height="3" />
      </g>
      {/* mouse */}
      <rect x="526" y="182" width="18" height="10" fill="#f0e4da" stroke={PIXEL.ink} strokeWidth="2" />
      <rect x="534" y="184" width="2" height="3" fill={PIXEL.ink} />
      {/* pencil cup */}
      <rect x="692" y="154" width="28" height="34" fill={PIXEL.plumDark} stroke={PIXEL.ink} strokeWidth="2" />
      <rect x="696" y="158" width="20" height="4" fill={PIXEL.plum} />
      <rect x="698" y="136" width="4" height="18" fill={PIXEL.gold} />
      <rect x="706" y="130" width="4" height="24" fill={PIXEL.sage} />
      <rect x="714" y="138" width="4" height="16" fill={PIXEL.rose} />

      {/* chunky CRT-style chairs (foreground) */}
      <g>
        <rect x="246" y="232" width="138" height="98" rx="14" fill="#260a17" stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="256" y="242" width="118" height="64" rx="8" fill="#3a1024" />
        <path
          d="M286 258l30 30M316 258l-30 30"
          stroke={PIXEL.rose}
          strokeWidth="9"
          strokeLinecap="square"
        />
      </g>
      <g>
        <rect x="538" y="236" width="138" height="94" rx="14" fill="#260a17" stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="548" y="246" width="118" height="62" rx="8" fill="#3a1024" />
        <path
          d="M578 262l30 30M608 262l-30 30"
          stroke={PIXEL.rose}
          strokeWidth="9"
          strokeLinecap="square"
        />
      </g>

      {/* left builder from behind */}
      <g>
        {/* torso hoodie */}
        <path
          d="M268 234l10-46 14-20h36l16 20 8 46z"
          fill="#2d0a16"
          stroke={PIXEL.ink}
          strokeWidth="4"
        />
        <path d="M292 168l20 0 12 18-20 12z" fill="#461022" stroke={PIXEL.ink} strokeWidth="3" />
        {/* head + cap */}
        <rect x="296" y="132" width="44" height="44" rx="8" fill="#3c1422" stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="292" y="126" width="52" height="16" rx="6" fill="#7d1730" stroke={PIXEL.ink} strokeWidth="4" />
        <rect x="334" y="142" width="20" height="10" rx="4" fill="#5b0e22" stroke={PIXEL.ink} strokeWidth="3" />
        <rect x="304" y="156" width="10" height="10" fill="#e8b48f" />
        <rect x="326" y="156" width="10" height="10" fill="#e8b48f" />
        <rect x="298" y="176" width="40" height="6" fill="#431020" />
        {/* arms on desk */}
        <path d="M270 190l8 34 18 12 10-8-14-12-4-30z" fill="#260912" stroke={PIXEL.ink} strokeWidth="3" />
        <path d="M358 190l-8 34-14 12-10-8 12-12 4-30z" fill="#260912" stroke={PIXEL.ink} strokeWidth="3" />
        <rect x="284" y="228" width="12" height="10" fill={PIXEL.skin} />
        <rect x="340" y="228" width="12" height="10" fill={PIXEL.skin} />
      </g>

      {/* right builder from behind */}
      <g>
        {/* torso cream hoodie */}
        <path
          d="M560 238l10-48 16-20h38l16 20 8 48z"
          fill={PIXEL.paper}
          stroke={PIXEL.ink}
          strokeWidth="4"
        />
        <path d="M584 172l24 0 12 20-24 10z" fill={PIXEL.cream} stroke={PIXEL.ink} strokeWidth="3" />
        {/* long hair */}
        <path
          d="M574 122h54v12h10v18h6v30h-8v24h-12v16h-14v-16h-10v-18h-12v-28h-10v-24h-4z"
          fill="#6b2d51"
          stroke={PIXEL.ink}
          strokeWidth="4"
        />
        <path d="M588 124h34v10h8v18h-8v16h-10v26h-10v-24h-10v-24h-4z" fill="#8e4270" />
        <rect x="598" y="130" width="16" height="6" fill="#c47aa0" />
        <rect x="622" y="162" width="6" height="26" fill={PIXEL.rose} opacity=".65" />
        <rect x="580" y="188" width="6" height="24" fill={PIXEL.gold} opacity=".55" />
        {/* arms */}
        <path d="M564 194l8 32 16 12 10-8-14-12-4-28z" fill={PIXEL.cream} stroke={PIXEL.ink} strokeWidth="3" />
        <path d="M650 194l-8 32-14 12-10-8 12-12 4-28z" fill={PIXEL.cream} stroke={PIXEL.ink} strokeWidth="3" />
        <rect x="578" y="230" width="12" height="10" fill={PIXEL.skin} />
        <rect x="636" y="230" width="12" height="10" fill={PIXEL.skin} />
      </g>
    </svg>
  );
}

/* ── Small pixel icons for floating labels ────────────────── */
const ICON_SPRITES: Record<string, string[]> = {
  calendar: [
    "..CC..CC..",
    ".CCCCCCCC.",
    "CCCCCCCCCC",
    "C........C",
    "C.CC.CC..C",
    "C........C",
    "C.CC.CC..C",
    "C........C",
    "CCCCCCCCCC",
    ".CCCCCCCC.",
  ],
  trophy: [
    ".CC....CC.",
    ".CCCCCCCC.",
    "..CCCCCC..",
    "...CCCC...",
    "....CC....",
    "....CC....",
    "...CCCC...",
    "..CCCCCC..",
    ".CCCCCCCC.",
    ".CCCCCCCC.",
  ],
  code: [
    "..C....C..",
    ".CC....CC.",
    "CC......CC",
    "C........C",
    "C........C",
    "C........C",
    "C........C",
    "CC......CC",
    ".CC....CC.",
    "..C....C..",
  ],
  pin: [
    "...CCCC...",
    "..CCCCCC..",
    ".CCCCCCCC.",
    ".CCC..CCC.",
    ".CCC..CCC.",
    ".CCCCCCCC.",
    "..CCCCCC..",
    "...CCCC...",
    "....CC....",
    "....CC....",
  ],
  doc: [
    ".CCCCCCC..",
    ".C.....CC.",
    ".C......CC",
    ".C..CC...C",
    ".C..CC...C",
    ".C.......C",
    ".C.......C",
    ".C.......C",
    ".C.......C",
    ".CCCCCCCCC",
  ],
};

export function PixelIcon({
  name,
  className,
}: {
  name: keyof typeof ICON_SPRITES | string;
  className?: string;
}) {
  const rows = ICON_SPRITES[name] ?? ICON_SPRITES.code;
  return <PixelSprite rows={rows} palette={{ C: "currentColor" }} className={className} />;
}
