import type { Metadata } from 'next';
import { CATEGORIES } from '@/lib/categories';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: '소개',
  description: `${SITE.name} 소개. ${SITE.description}`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <article className="max-w-[720px]">
        <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
          소개
        </h1>
        <div className="post-body mt-8">
          <p>
            {SITE.name}는 AI와 함께 하는 1인 게임 개발, 주식 투자, 운동을
            기록하는 블로그입니다. {SITE.tagline}
          </p>
          <h2>카테고리</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <strong>{c.name}</strong>: {c.description}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}
