import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { CategoryLabel } from '@/components/CategoryLabel';
import { Toc, type TocItem } from '@/components/Toc';
import { getCategory } from '@/lib/categories';
import { dotDate, kstTime, shortDate } from '@/lib/format';
import { getAllPosts, getPost, getPostsByCategory } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';
import { absoluteUrl, SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    ...pageMeta({
      title: post.title,
      description: post.summary,
      path: `/posts/${post.slug}`,
      image: post.image
        ? { url: post.image, alt: post.title }
        : {
            url: `/posts/${post.slug}/opengraph-image`,
            alt: post.title,
            width: 1200,
            height: 630,
          },
      openGraph: {
        type: 'article',
        publishedTime: kstTime(post.date),
        modifiedTime: kstTime(post.updated ?? post.date),
        section: getCategory(post.category)?.name,
        tags: post.tags,
        authors: [SITE.author],
      },
    }),
    keywords: post.tags,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const category = getCategory(post.category)!;

  // posts/ 폴더의 파일만 import된다(번들러가 폴더 전체를 미리 컴파일).
  const mod = await import(`@/posts/${post.file}`);
  const Content = mod.default;
  const toc: TocItem[] = mod.toc ?? [];

  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = all[index + 1];
  const related = getPostsByCategory(post.category)
    .filter((p) => p.slug !== slug)
    .slice(0, 5);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: kstTime(post.date),
    dateModified: kstTime(post.updated ?? post.date),
    inLanguage: 'ko-KR',
    url: absoluteUrl(`/posts/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`),
    image: absoluteUrl(post.image ?? `/posts/${post.slug}/opengraph-image`),
    articleSection: category.name,
    keywords: post.tags.join(', '),
    author: { '@type': 'Person', name: SITE.author, url: absoluteUrl('/about') },
    publisher: { '@type': 'Person', name: SITE.author, url: absoluteUrl('/') },
  };

  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
      <script
        type="application/ld+json"
        // Next.js 공식 가이드: '<'를 이스케이프해서 스크립트 삽입을 막는다.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-ink"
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
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        전체 기록
      </Link>

      <div className="mt-6 flex flex-wrap items-start gap-16">
        <article className="min-w-0 max-w-[720px] flex-[999_1_560px]">
          <header className="border-b border-strong pb-8">
            <CategoryLabel category={category} link className="text-sm" />
            <h1 className="mt-2 text-[30px] leading-[1.35] font-bold tracking-[-0.02em] sm:text-[40px]">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-muted">
              <time dateTime={post.date}>{dotDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <span>
                  수정 <time dateTime={post.updated}>{dotDate(post.updated)}</time>
                </span>
              )}
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/tags/${t}`}
                  className="inline-flex min-h-11 items-center hover:text-ink"
                >
                  #{t}
                </Link>
              ))}
            </div>
          </header>

          <AdSlot position="post-top" />

          <div className="post-body mt-8">
            <Content />
          </div>

          <AdSlot position="post-bottom" />

          <nav
            aria-label="이전 기록과 다음 기록"
            className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 border-t border-strong pt-8"
          >
            <AdjacentCard label="이전 기록" post={older} />
            <AdjacentCard label="다음 기록" post={newer} alignRight />
          </nav>
        </article>

        <aside
          className="flex min-w-0 flex-[1_1_220px] flex-col gap-10"
          aria-label="글 사이드바"
        >
          {toc.length > 1 && <Toc items={toc} />}
          {related.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-bold">같은 카테고리의 기록</h2>
              <ul className="flex flex-col gap-1 text-sm leading-[1.6]">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/posts/${p.slug}`} className="block py-1.5 hover:underline">
                      <time
                        dateTime={p.date}
                        className="mr-2 font-mono text-muted"
                      >
                        {shortDate(p.date)}
                      </time>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}

function AdjacentCard({
  label,
  post,
  alignRight = false,
}: {
  label: string;
  post?: { slug: string; title: string; date: string };
  alignRight?: boolean;
}) {
  const cls = `block rounded-lg border border-line bg-surface p-5 ${alignRight ? 'text-right' : ''}`;
  if (!post) {
    return (
      <div className={cls}>
        <p className="text-[13px] text-muted">{label}</p>
        <p className="mt-1.5 text-base leading-normal font-bold text-muted">아직 없음</p>
      </div>
    );
  }
  return (
    <Link href={`/posts/${post.slug}`} className={`${cls} hover:border-strong`}>
      <p className="text-[13px] text-muted">
        {label} · <time dateTime={post.date}>{shortDate(post.date)}</time>
      </p>
      <p className="mt-1.5 text-base leading-normal font-bold">{post.title}</p>
    </Link>
  );
}
