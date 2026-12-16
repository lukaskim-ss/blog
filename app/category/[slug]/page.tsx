import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryDot } from '@/components/CategoryLabel';
import { FilterPills } from '@/components/FilterPills';
import { HomeSidebar } from '@/components/HomeSidebar';
import { PostList } from '@/components/PostList';
import { CATEGORIES, getCategory } from '@/lib/categories';
import { getPostsByCategory } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: c.name,
    description: `${c.name} 기록 모음. ${c.description}`,
    path: `/category/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const posts = getPostsByCategory(slug);

  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <section className="max-w-[720px]">
        <p className="mb-4 flex items-center gap-2 font-mono text-sm text-muted">
          <CategoryDot category={category} />
          카테고리 · {posts.length}개의 기록
        </p>
        <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
          {category.name}
        </h1>
        <p className="mt-5 text-lg leading-[1.7] text-secondary">
          {category.description}
        </p>
      </section>
      <div className="mt-12">
        <FilterPills current={slug} />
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
