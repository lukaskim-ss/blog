import type { MetadataRoute } from 'next';
import { CATEGORIES } from '@/lib/categories';
import { kstTime } from '@/lib/format';
import {
  getAllPosts,
  getAllTags,
  getPostsByCategory,
  getPostsByTag,
} from '@/lib/posts';
import { absoluteUrl } from '@/lib/site';

const latest = (posts: { date: string; updated?: string }[]) =>
  posts
    .map((p) => p.updated ?? p.date)
    .sort()
    .at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const entry = (
    path: string,
    date?: string
  ): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    ...(date ? { lastModified: kstTime(date) } : {}),
  });

  return [
    entry('/', latest(posts)),
    ...posts.map((p) => entry(`/posts/${p.slug}`, p.updated ?? p.date)),
    ...CATEGORIES.filter((c) => getPostsByCategory(c.slug).length > 0).map(
      (c) => entry(`/category/${c.slug}`, latest(getPostsByCategory(c.slug)))
    ),
    entry('/tags', latest(posts)),
    ...getAllTags().map(({ tag }) =>
      entry(`/tags/${tag}`, latest(getPostsByTag(tag)))
    ),
    entry('/about'),
    entry('/privacy'),
    entry('/contact'),
  ];
}
