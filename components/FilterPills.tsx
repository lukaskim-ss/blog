import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { CategoryDot } from './CategoryLabel';

const base =
  'inline-flex min-h-11 items-center gap-2 rounded-full border px-[18px] text-[15px] font-medium';
const on = 'border-strong bg-strong text-on-strong';
const off = 'border-line bg-surface text-ink';

/** 카테고리 필터. 각 버튼은 카테고리 페이지로 가는 링크다. */
export function FilterPills({ current }: { current?: string }) {
  return (
    <nav aria-label="카테고리 필터" className="flex flex-wrap gap-2">
      <Link
        href="/"
        className={`${base} ${current ? off : on}`}
        aria-current={current ? undefined : 'page'}
      >
        전체
      </Link>
      {CATEGORIES.map((c) => {
        const active = current === c.slug;
        return (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className={`${base} ${active ? on : off}`}
            aria-current={active ? 'page' : undefined}
          >
            {!active && <CategoryDot category={c} />}
            {c.name}
          </Link>
        );
      })}
    </nav>
  );
}
