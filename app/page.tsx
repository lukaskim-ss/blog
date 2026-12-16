import { FilterPills } from '@/components/FilterPills';
import { HomeSidebar } from '@/components/HomeSidebar';
import { PostList } from '@/components/PostList';
import { dotDate } from '@/lib/format';
import { getAllPosts } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({ description: SITE.description, path: '/' });

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  inLanguage: 'ko-KR',
};

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts[0]?.date;

  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <section className="max-w-[720px]">
        {latest && (
          <p className="mb-4 font-mono text-sm text-muted">
            <time dateTime={latest}>{dotDate(latest)}</time> · 오늘도 기록 중
          </p>
        )}
        <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
          {SITE.title}
        </h1>
        <p className="mt-5 text-lg leading-[1.7] text-secondary">
          {SITE.tagline}
        </p>
      </section>

      <div className="mt-12">
        <FilterPills />
      </div>

      <div className="mt-12 flex flex-wrap items-start gap-16">
        <div className="min-w-0 flex-[999_1_560px]">
          <PostList posts={posts} />
        </div>
        <HomeSidebar />
      </div>
    </main>
  );
}
