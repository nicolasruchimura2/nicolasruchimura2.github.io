// Small diagrams drawn in code for the featured projects.
// Each one shows what the project does, in the site palette, with the accent on the one thing that matters.

const W = 232;
const H = 144;
const CELL = 14;
const STEP = 16;

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/* A* on a 2D grid: walls, expanded nodes and the optimal path */
const GRID_COLS = 13;
const GRID_ROWS = 8;
const WALLS = new Set(
  [
    [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [5, 7],
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4],
    [1, 2], [2, 2], [2, 3],
    [10, 2], [10, 3],
  ].map(([c, r]) => `${c},${r}`)
);
const PATH = [
  [1, 6], [2, 6], [3, 6], [4, 6], [4, 5], [4, 4], [4, 3], [4, 2], [4, 1],
  [5, 1], [6, 1], [7, 1], [7, 2], [7, 3], [7, 4], [7, 5],
  [8, 5], [9, 5], [10, 5], [11, 5], [11, 4], [11, 3], [11, 2], [11, 1],
];

function PathfindingVisual() {
  const ox = (W - (GRID_COLS * STEP - 2)) / 2;
  const oy = (H - (GRID_ROWS * STEP - 2)) / 2;
  const onPath = new Set(PATH.map(([c, r]) => `${c},${r}`));
  const near = (c, r) => PATH.some(([pc, pr]) => Math.abs(pc - c) + Math.abs(pr - r) <= 1);
  const center = (c, r) => [ox + c * STEP + CELL / 2, oy + r * STEP + CELL / 2];
  const [sx, sy] = center(...PATH[0]);
  const [gx, gy] = center(...PATH[PATH.length - 1]);

  const cells = [];
  for (let r = 0; r < GRID_ROWS; r += 1) {
    for (let c = 0; c < GRID_COLS; c += 1) {
      const key = `${c},${r}`;
      let cls = 'fill-fg opacity-[0.04]';
      if (WALLS.has(key)) cls = 'fill-fg-3 opacity-40';
      else if (onPath.has(key) || near(c, r)) cls = 'fill-accent opacity-[0.14]';
      cells.push(
        <rect key={key} x={ox + c * STEP} y={oy + r * STEP} width={CELL} height={CELL} rx="2" className={cls} />
      );
    }
  }

  return (
    <>
      {cells}
      <polyline
        points={PATH.map(([c, r]) => center(c, r).join(',')).join(' ')}
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-accent"
      />
      <circle cx={sx} cy={sy} r="4" className="fill-fg" />
      <circle cx={gx} cy={gy} r="4" strokeWidth="2" className="fill-page stroke-accent" />
    </>
  );
}

/* Incident lifecycle: state changes on top, the notification each one sends below */
const STATES = {
  pt: ['aberto', 'atribuído', 'resolvido'],
  en: ['open', 'assigned', 'resolved'],
};

function IncidentVisual({ lang }) {
  const xs = [44, 116, 188];
  const top = 72;
  const bottom = 116;
  const labels = STATES[lang] || STATES.en;

  return (
    <>
      <line x1={xs[0]} y1={top} x2={xs[1]} y2={top} strokeWidth="1.5" className="stroke-fg-3" />
      <line x1={xs[1]} y1={top} x2={xs[2]} y2={top} strokeWidth="1.5" className="stroke-accent" />
      <line x1="16" y1={bottom} x2={W - 16} y2={bottom} strokeWidth="1" className="stroke-fg opacity-10" />
      {xs.map((x, i) => {
        const last = i === xs.length - 1;
        return (
          <g key={x}>
            <text
              x={x}
              y={top - 20}
              textAnchor="middle"
              className={`font-mono text-[11px] ${last ? 'fill-accent' : 'fill-fg-2'}`}
            >
              {labels[i]}
            </text>
            <line
              x1={x}
              y1={top + 8}
              x2={x}
              y2={bottom - 6}
              strokeWidth="1"
              strokeDasharray="2 3"
              className="stroke-fg-3"
            />
            <circle cx={x} cy={top} r="6" className={last ? 'fill-accent' : 'fill-fg-3'} />
            <rect
              x={x - 8}
              y={bottom - 5}
              width="16"
              height="10"
              rx="2"
              strokeWidth="1.5"
              className={`fill-page ${last ? 'stroke-accent' : 'stroke-fg-3'}`}
            />
            <polyline
              points={`${x - 6},${bottom - 3} ${x},${bottom + 1} ${x + 6},${bottom - 3}`}
              fill="none"
              strokeWidth="1.25"
              className={last ? 'stroke-accent' : 'stroke-fg-3'}
            />
          </g>
        );
      })}
    </>
  );
}

/* Ratings matrix: users × movies, known ratings in grey steps, predicted ones in the accent */
function RatingsVisual() {
  const cols = 12;
  const rows = 7;
  const ox = (W - (cols * STEP - 2)) / 2;
  const oy = (H - (rows * STEP - 2)) / 2;
  const rand = seeded(7);
  const predicted = new Set(['3,1', '9,3', '6,5']);
  const cells = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const key = `${c},${r}`;
      const x = ox + c * STEP;
      const y = oy + r * STEP;
      const roll = rand();
      if (predicted.has(key)) {
        cells.push(<rect key={key} x={x} y={y} width={CELL} height={CELL} rx="2" className="fill-accent" />);
      } else if (roll < 0.38) {
        cells.push(
          <rect
            key={key}
            x={x + 0.5}
            y={y + 0.5}
            width={CELL - 1}
            height={CELL - 1}
            rx="2"
            fill="none"
            strokeWidth="1"
            className="stroke-fg opacity-10"
          />
        );
      } else {
        const rating = 1 + Math.floor(rand() * 5);
        cells.push(
          <rect
            key={key}
            x={x}
            y={y}
            width={CELL}
            height={CELL}
            rx="2"
            className="fill-fg"
            style={{ opacity: 0.05 + rating * 0.055 }}
          />
        );
      }
    }
  }

  return <>{cells}</>;
}

/* Monte Carlo: distribution of simulated outcomes, with the mean marked */
function MonteCarloVisual() {
  const bars = 28;
  const left = 16;
  const span = W - 32;
  const base = 124;
  const maxH = 92;
  const step = span / bars;
  const mu = 15.5;
  const sigma = 4.6;
  const rand = seeded(42);
  const meanX = left + mu * step + step / 2;

  return (
    <>
      {Array.from({ length: bars }, (_, i) => {
        const g = Math.exp(-((i - mu) ** 2) / (2 * sigma ** 2));
        const h = Math.max(3, maxH * g * (0.9 + rand() * 0.18));
        return (
          <rect
            key={i}
            x={left + i * step + 1}
            y={base - h}
            width={step - 2}
            height={h}
            rx="1"
            className="fill-fg-3 opacity-50"
          />
        );
      })}
      <line x1={left} y1={base + 0.5} x2={left + span} y2={base + 0.5} strokeWidth="1" className="stroke-fg opacity-15" />
      <line
        x1={meanX}
        y1={20}
        x2={meanX}
        y2={base}
        strokeWidth="1.5"
        strokeDasharray="3 3"
        className="stroke-accent"
      />
      <circle cx={meanX} cy={20} r="3" className="fill-accent" />
    </>
  );
}

const VISUALS = {
  '2D-Grid-Pathfinding-Heuristic-Search-Engine': PathfindingVisual,
  'Sistema-de-Notificacao-de-Incidentes-e-Envio-de-Intervencoes-de-Manutencao': IncidentVisual,
  'movie-lens-ml': RatingsVisual,
  'booking_sim---MonteCarlo': MonteCarloVisual,
};

export function hasProjectVisual(name) {
  return Boolean(VISUALS[name]);
}

export function ProjectVisual({ name, lang, className = '' }) {
  const Visual = VISUALS[name];
  if (!Visual) return null;

  return (
    <div className={`aspect-[232/144] w-full overflow-hidden rounded-lg border border-line bg-page ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-hidden="true">
        <Visual lang={lang} />
      </svg>
    </div>
  );
}

export { PathfindingVisual, W as VISUAL_WIDTH, H as VISUAL_HEIGHT };
