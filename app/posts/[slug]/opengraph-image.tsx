import { getCategory } from '@/lib/categories';
import { dotDate } from '@/lib/format';
import { ogImage, OG_SIZE } from '@/lib/og';
import { getAllPosts, getPost } from '@/lib/posts';

export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPost((await params).slug)!;
  const category = getCategory(post.category)!;
  return ogImage({
    eyebrow: category.name,
    title: post.title,
    footer: dotDate(post.date),
    color: category.light,
  });
}
