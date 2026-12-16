import Link from 'next/link';
import { getCategory } from '@/lib/categories';
import { monthLabel, shortDate } from '@/lib/format';
import type { PostMeta } from '@/lib/posts';
import { CategoryLabel } from './CategoryLabel';

/** 월별로 묶은 기록 목록 */
export function PostList({
  posts,
  headingLevel = 2,
}: {
  posts: PostMeta[];
  headingLevel?: 2 | 3;
}) {
  const months = new Map<string, PostMeta[]>();
  for (const p of posts) {
    const key = p.date.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), p]);
  }
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const T = headingLevel === 2 ? 'h3' : 'h4';

  if (posts.length === 0) {
    return <p className="py-6 text-secondary">아직 기록이 없습니다.</p>;
  }

  return (
    <div>
      {[...months].map(([key, list]) => (
        <section
          key={key}
          className="mb-12"
          aria-label={monthLabel(list[0].date)}
        >
          <H className="mb-2 border-b border-strong pb-3 font-mono text-sm font-medium text-muted">
            {monthLabel(list[0].date)}
          </H>
          <ul>
            {list.map((p) => {
              const cat = getCategory(p.category)!;
              return (
                <li key={p.slug} className="border-b border-line">
                  <article className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-5">
                    <time
                      dateTime={p.date}
                      className="pt-[3px] font-mono text-sm text-muted"
                    >
                      {shortDate(p.date)}
                    </time>
                    <div className="min-w-0">
                      <CategoryLabel category={cat} className="text-[13px]" />
                      <T className="mt-2 text-[19px] leading-[1.45] font-bold sm:text-[21px]">
                        <Link
                          href={`/posts/${p.slug}`}
                          className="hover:underline hover:decoration-1 hover:underline-offset-4"
                        >
                          {p.title}
                        </Link>
                      </T>
                      <p className="mt-2 line-clamp-2 text-base leading-[1.7] text-secondary">
                        {p.summary}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
