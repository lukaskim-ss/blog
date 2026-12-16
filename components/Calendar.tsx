'use client';

// 기록 달력. 기록이 있는 날은 카테고리 색으로 칠하고, 누르면 그날의 글로 간다.
import Link from 'next/link';
import {
  useMemo,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';

export type CalendarPost = {
  date: string;
  slug: string;
  title: string;
  category: string;
};
export type CalendarCategory = {
  slug: string;
  name: string;
  light: string;
  dark: string;
};

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

const pad = (n: number) => String(n).padStart(2, '0');
const ym = (y: number, m: number) => `${y}-${pad(m)}`;

// 오늘 날짜는 브라우저에서만 계산한다(정적 HTML은 빌드한 날 기준이라 틀릴 수 있음).
const noop = () => () => {};
function useToday(): string | null {
  return useSyncExternalStore(
    noop,
    () => {
      const d = new Date();
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },
    () => null
  );
}

export function Calendar({
  posts,
  categories,
  initialMonth,
}: {
  posts: CalendarPost[];
  categories: CalendarCategory[];
  /** 'YYYY-MM' */
  initialMonth: string;
}) {
  const today = useToday();
  const [month, setMonth] = useState(initialMonth);
  const [year, mon] = month.split('-').map(Number);

  const byDay = useMemo(() => {
    const map = new Map<string, CalendarPost[]>();
    for (const p of posts) map.set(p.date, [...(map.get(p.date) ?? []), p]);
    return map;
  }, [posts]);
  const catOf = (slug: string) => categories.find((c) => c.slug === slug);

  const first = posts.length ? posts[posts.length - 1].date.slice(0, 7) : month;
  const todayMonth = today?.slice(0, 7);
  const last = [initialMonth, todayMonth ?? initialMonth].sort()[1];

  const startWeekday = new Date(year, mon - 1, 1).getDay();
  const daysInMonth = new Date(year, mon, 0).getDate();
  const recordDays = [...byDay.keys()].filter((d) =>
    d.startsWith(month)
  ).length;

  function move(delta: number) {
    const d = new Date(year, mon - 1 + delta, 1);
    setMonth(ym(d.getFullYear(), d.getMonth() + 1));
  }

  const cells: (number | null)[] = [
    ...Array.from({ length: startWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);

  return (
    <section
      aria-label="기록 달력"
      className="rounded-2xl border border-line bg-surface px-3 pt-3 pb-4 shadow-[var(--shadow)]"
    >
      <div className="flex items-center justify-between pl-1.5">
        <div>
          <h2 className="flex items-baseline gap-2" aria-live="polite">
            <span className="text-lg font-bold tracking-[-0.01em]">
              {mon}월
            </span>
            <span className="font-mono text-xs font-normal text-muted">
              {year}
            </span>
          </h2>
          <p className="mt-0.5 font-mono text-xs text-muted">
            기록한 날 {recordDays}일
          </p>
        </div>
        <div className="flex">
          <NavButton
            label="이전 달"
            disabled={month <= first}
            onClick={() => move(-1)}
          >
            <path d="M15 6l-6 6 6 6" />
          </NavButton>
          <NavButton
            label="다음 달"
            disabled={month >= last}
            onClick={() => move(1)}
          >
            <path d="M9 6l6 6-6 6" />
          </NavButton>
        </div>
      </div>

      <div
        className="mt-2 grid grid-cols-7 gap-0.5 text-center text-[11px] text-muted"
        aria-hidden="true"
      >
        {WEEK.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-0.5" role="list">
        {cells.map((n, i) => {
          if (n === null) return <span key={i} aria-hidden="true" />;
          const date = `${month}-${pad(n)}`;
          const list = byDay.get(date);
          const cat = list ? catOf(list[0].category) : undefined;
          const isToday = date === today;
          const isFuture = today !== null && date > today;
          const style = cat
            ? ({
                '--cat-light': cat.light,
                '--cat-dark': cat.dark,
              } as CSSProperties)
            : undefined;
          const cls = [
            'cat flex h-[34px] flex-col items-center justify-center gap-0.5 rounded-lg font-mono text-xs',
            isToday
              ? 'bg-strong font-bold text-on-strong'
              : list
                ? 'bg-[color-mix(in_srgb,var(--cat)_var(--tint),transparent)] font-bold text-ink'
                : isFuture
                  ? 'text-future'
                  : 'text-ink',
          ].join(' ');
          const dot = (
            <span
              aria-hidden="true"
              className={`size-1 rounded-full ${
                list ? (isToday ? 'today-dot' : 'bg-[var(--cat)]') : ''
              }`}
            />
          );
          if (!list) {
            return (
              <span key={i} role="listitem" className={cls}>
                <span>{n}</span>
                {dot}
              </span>
            );
          }
          // 화면에 보이는 숫자로 시작해야 음성 명령·화면 낭독기와 맞는다(접근성 검사).
          const label = `${n}일 기록: ${list
            .map((p) => `${p.title} (${catOf(p.category)?.name ?? ''})`)
            .join(', ')}`;
          return (
            <span key={i} role="listitem" className="contents">
              <Link
                href={`/posts/${list[0].slug}`}
                className={`${cls} hover:outline hover:outline-1 hover:outline-[var(--cat)]`}
                style={style}
                aria-label={label}
                title={label}
              >
                <span>{n}</span>
                {dot}
              </Link>
            </span>
          );
        })}
      </div>
    </section>
  );
}

function NavButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 cursor-pointer items-center justify-center rounded-[10px] text-ink hover:bg-divider disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}
