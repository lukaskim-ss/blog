import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Category } from '@/lib/categories';

export function catStyle(c: Category): CSSProperties {
  return { '--cat-light': c.light, '--cat-dark': c.dark } as CSSProperties;
}

export function CategoryDot({ category }: { category: Category }) {
  return (
    <span
      aria-hidden="true"
      className="cat inline-block size-2 shrink-0 rounded-full bg-[var(--cat)]"
      style={catStyle(category)}
    />
  );
}

/** 카테고리 이름(카테고리 색 글자 + 점). 페이지 배경 위에서만 쓴다(카드 위에서는 대비 부족). */
export function CategoryLabel({
  category,
  link = false,
  className = '',
}: {
  category: Category;
  link?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <CategoryDot category={category} />
      {category.name}
    </>
  );
  const cls = `cat inline-flex items-center gap-2 font-medium text-[var(--cat)] ${className}`;
  return link ? (
    <Link
      href={`/category/${category.slug}`}
      className={`${cls} min-h-11`}
      style={catStyle(category)}
    >
      {inner}
    </Link>
  ) : (
    <span className={cls} style={catStyle(category)}>
      {inner}
    </span>
  );
}
