import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllTags } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: '태그',
  description: '태그별 기록 모음',
  path: '/tags',
});

export default function TagsPage() {
  const tags = getAllTags();
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
        태그
      </h1>
      <ul className="mt-10 flex max-w-[720px] flex-wrap gap-2 font-mono text-sm">
        {tags.map(({ tag, count }) => (
          <li key={tag}>
            <Link
              href={`/tags/${tag}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-3"
            >
              #{tag}
              <span className="text-muted">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
