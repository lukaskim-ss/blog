import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostList } from '@/components/PostList';
import { getAllTags, getPostsByTag } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return pageMeta({
    title: `#${tag}`,
    description: `'${tag}' 태그가 붙은 기록 모음`,
    path: `/tags/${tag}`,
  });
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);
  if (posts.length === 0) notFound();

  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <div className="max-w-[720px]">
        <Link
          href="/tags"
          className="inline-flex min-h-11 items-center font-mono text-sm text-muted"
        >
          태그 · {posts.length}개의 기록
        </Link>
        <h1 className="mt-2 font-mono text-[32px] leading-[1.3] font-medium sm:text-[40px]">
          #{tag}
        </h1>
        <div className="mt-12">
          <PostList posts={posts} />
        </div>
      </div>
    </main>
  );
}
