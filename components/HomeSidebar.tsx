import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';
import { getAllPosts, getAllTags } from '@/lib/posts';
import { AdSlot } from './AdSlot';
import { Calendar } from './Calendar';
import { CategoryDot } from './CategoryLabel';

export function HomeSidebar() {
  const posts = getAllPosts();
  const tags = getAllTags().slice(0, 20);
  const counts = new Map<string, number>();
  for (const p of posts)
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);

  return (
    <aside
      className="flex min-w-0 flex-[1_1_260px] flex-col gap-10"
      aria-label="사이드바"
    >
      <Calendar
        posts={posts.map(({ date, slug, title, category }) => ({
          date,
          slug,
          title,
          category,
        }))}
        categories={CATEGORIES.map(({ slug, name, light, dark }) => ({
          slug,
          name,
          light,
          dark,
        }))}
        initialMonth={posts[0]?.date.slice(0, 7) ?? '2026-12'}
      />

      <section>
        <h2 className="mb-4 text-sm font-bold">카테고리</h2>
        <ul className="flex flex-col gap-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}`} className="block py-1">
                <span className="flex items-center gap-2 text-base font-bold">
                  <CategoryDot category={c} />
                  {c.name}
                  <span className="font-mono text-xs font-normal text-muted">
                    {counts.get(c.slug) ?? 0}
                  </span>
                </span>
                <span className="mt-1 ml-4 block text-sm leading-[1.6] text-muted">
                  {c.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {tags.length > 0 && (
        <section>
          <h2 className="mb-4 text-sm font-bold">
            <Link href="/tags">태그</Link>
          </h2>
          <ul className="flex flex-wrap gap-2 font-mono text-[13px]">
            {tags.map(({ tag }) => (
              <li key={tag}>
                <Link
                  href={`/tags/${tag}`}
                  className="inline-flex min-h-11 items-center rounded-md border border-line bg-surface px-2.5"
                >
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-2 text-sm font-bold">구독</h2>
        <p className="mb-3 text-sm leading-[1.6] text-muted">
          새 기록을 RSS로 받아보세요.
        </p>
        <a
          href="/feed.xml"
          className="inline-flex min-h-11 items-center rounded-lg border border-strong px-4 text-sm font-medium"
        >
          RSS 피드
        </a>
      </section>

      <AdSlot position="sidebar" />
    </aside>
  );
}
