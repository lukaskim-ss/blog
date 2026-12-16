'use client';

// 적 AI 상태 머신 데모. 플레이어(사각형)를 움직이면 적(원)이 순찰 → 추격 → 복귀로 바뀐다.
// 샘플 글(2026-12-16-enemy-patrol-ai.mdx)에서 쓴다.
import { useEffect, useRef, useState } from 'react';

type State = 'PATROL' | 'CHASE' | 'RETURN';
type Vec = { x: number; y: number };

const W = 560;
const H = 260;
const PATROL: Vec[] = [
  { x: 90, y: 70 },
  { x: 470, y: 70 },
];
const SPEED = { PATROL: 60, CHASE: 95, RETURN: 70 }; // px/초
const LABEL: Record<State, string> = {
  PATROL: '순찰',
  CHASE: '추격',
  RETURN: '복귀',
};

const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

function step(from: Vec, to: Vec, max: number): Vec {
  const d = dist(from, to);
  if (d <= max || d === 0) return { ...to };
  return {
    x: from.x + ((to.x - from.x) / d) * max,
    y: from.y + ((to.y - from.y) / d) * max,
  };
}

export function PatrolDemo() {
  const [sight, setSight] = useState(110);
  const [gap, setGap] = useState(40); // 놓치는 거리 = 발견 거리 + gap
  const [player, setPlayer] = useState<Vec>({ x: 280, y: 210 });
  const [enemy, setEnemy] = useState<Vec>(PATROL[0]);
  const [state, setState] = useState<State>('PATROL');
  const [switches, setSwitches] = useState(0);

  // 애니메이션 루프에서 최신 값을 읽기 위한 참조
  const sim = useRef({
    enemy: PATROL[0],
    state: 'PATROL' as State,
    target: 1,
    player,
    sight,
    gap,
  });
  useEffect(() => {
    sim.current.player = player;
    sim.current.sight = sight;
    sim.current.gap = gap;
  }, [player, sight, gap]);

  // 화면에 보일 때만 움직인다(배터리 절약).
  const figRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = figRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    let last = performance.now();
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * (reduce ? 0.5 : 1);
      last = now;
      const s = sim.current;
      const d = dist(s.enemy, s.player);
      let next = s.state;
      if (s.state === 'PATROL' && d < s.sight) next = 'CHASE';
      else if (s.state === 'CHASE' && d > s.sight + s.gap) next = 'RETURN';
      else if (s.state === 'RETURN' && d < s.sight) next = 'CHASE';
      else if (s.state === 'RETURN' && dist(s.enemy, PATROL[s.target]) < 2)
        next = 'PATROL';

      const goal = next === 'CHASE' ? s.player : PATROL[s.target];
      s.enemy = step(s.enemy, goal, SPEED[next] * dt);
      if (next === 'PATROL' && dist(s.enemy, PATROL[s.target]) < 1)
        s.target = 1 - s.target;
      if (next !== s.state) setSwitches((n) => n + 1);
      s.state = next;
      setEnemy(s.enemy);
      setState(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  const svgRef = useRef<SVGSVGElement>(null);
  function moveTo(clientX: number, clientY: number) {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r) return;
    setPlayer({
      x: clamp(((clientX - r.left) / r.width) * W, 10, W - 10),
      y: clamp(((clientY - r.top) / r.height) * H, 10, H - 10),
    });
  }
  function nudge(dx: number, dy: number) {
    setPlayer((p) => ({
      x: clamp(p.x + dx, 10, W - 10),
      y: clamp(p.y + dy, 10, H - 10),
    }));
  }

  const d = Math.round(dist(enemy, player));

  return (
    <figure
      ref={figRef}
      className="patrol-demo not-prose my-8 rounded-lg border border-line bg-surface p-4 sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-sm">
        <span>
          상태{' '}
          <strong className="text-ink" aria-live="polite">
            {LABEL[state]}
          </strong>
        </span>
        <span className="text-muted">거리 {d}px</span>
        <span className="text-muted">상태 전환 {switches}회</span>
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full touch-none rounded-md bg-bg"
        role="img"
        aria-label={`적 상태 ${LABEL[state]}, 플레이어와의 거리 ${d}픽셀`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          moveTo(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => e.buttons === 1 && moveTo(e.clientX, e.clientY)}
      >
        <line
          x1={PATROL[0].x}
          y1={PATROL[0].y}
          x2={PATROL[1].x}
          y2={PATROL[1].y}
          stroke="var(--border)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <circle
          cx={enemy.x}
          cy={enemy.y}
          r={sight + gap}
          fill="none"
          stroke="var(--border)"
          strokeDasharray="4 4"
        />
        <circle
          cx={enemy.x}
          cy={enemy.y}
          r={sight}
          fill="color-mix(in srgb, #5B3FD9 8%, transparent)"
          stroke="color-mix(in srgb, #5B3FD9 40%, transparent)"
        />
        <circle
          cx={enemy.x}
          cy={enemy.y}
          r="10"
          fill={state === 'CHASE' ? '#B4470F' : '#5B3FD9'}
        />
        <rect
          x={player.x - 9}
          y={player.y - 9}
          width="18"
          height="18"
          rx="3"
          fill="var(--ink)"
        />
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <div className="flex gap-1" role="group" aria-label="플레이어 이동">
          {(
            [
              ['←', -30, 0, '왼쪽'],
              ['↑', 0, -30, '위'],
              ['↓', 0, 30, '아래'],
              ['→', 30, 0, '오른쪽'],
            ] as const
          ).map(([s, dx, dy, name]) => (
            <button
              key={name}
              type="button"
              aria-label={`플레이어 ${name}로 이동`}
              onClick={() => nudge(dx, dy)}
              className="size-11 cursor-pointer rounded-md border border-line bg-bg font-mono"
            >
              {s}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2">
          발견 거리
          <input
            type="range"
            min="60"
            max="160"
            value={sight}
            onChange={(e) => setSight(Number(e.target.value))}
          />
          <span className="w-12 font-mono text-muted">{sight}</span>
        </label>
        <label className="flex items-center gap-2">
          여유 거리
          <input
            type="range"
            min="0"
            max="80"
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
          />
          <span className="w-12 font-mono text-muted">{gap}</span>
        </label>
      </div>
      <figcaption>
        화면을 누르거나 끌어서(또는 화살표 버튼으로) 플레이어를 움직여 보세요.
        여유 거리를 0으로 두고 경계에 서 있으면 상태 전환 횟수가 빠르게
        늘어납니다.
      </figcaption>
    </figure>
  );
}
