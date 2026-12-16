import { notFound } from 'next/navigation';
import { getAllPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // posts/ 폴더의 파일만 import된다(번들러가 폴더 전체를 미리 컴파일).
  const { default: Content } = await import(`@/posts/${post.file}`);

  return (
    <article className="prose mx-auto max-w-3xl px-6 py-12">
      <h1>{post.title}</h1>
      <Content />
    </article>
  );
}
