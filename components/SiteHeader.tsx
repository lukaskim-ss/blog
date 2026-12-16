import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { SITE } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';

const item = 'flex min-h-11 shrink-0 items-center px-2';

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      {/* 넓은 화면: 로고 · 메뉴 · 다크 모드 버튼 한 줄 / 좁은 화면: 메뉴가 둘째 줄(가로 스크롤) */}
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-3 px-5 pt-3 sm:px-8 sm:py-5">
        <Link
          href="/"
          className="flex min-h-11 items-center font-mono text-lg font-medium"
        >
          {SITE.name}
        </Link>
        <nav
          aria-label="주 메뉴"
          className="order-3 -mx-2 flex w-[calc(100%+1rem)] overflow-x-auto pb-1 text-[15px] sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-x-2 sm:overflow-visible sm:pb-0"
        >
          <Link href="/" className={item}>
            전체
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className={item}>
              {c.name}
            </Link>
          ))}
          <Link href="/about" className={item}>
            소개
          </Link>
        </nav>
        <div className="ml-auto sm:ml-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
