// 글 목록과 메타데이터. posts/ 폴더의 .md/.mdx 파일을 읽는다.
// 파일명 규칙: YYYY-MM-DD-{slug}.md(x) → 주소 /posts/{slug}
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { isCategorySlug, type CategorySlug } from './categories';

export const POSTS_DIR = path.join(process.cwd(), 'posts');

const FILE_RE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.(mdx?)$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// 태그도 주소(/tags/{tag})가 되므로 영어 소문자·숫자·하이픈만 허용한다.
const TAG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PostMeta = {
  slug: string;
  /** posts/ 안의 파일명(확장자 포함) */
  file: string;
  format: 'md' | 'mdx';
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD, 수정한 날. 없으면 undefined */
  updated?: string;
  category: CategorySlug;
  tags: string[];
  summary: string;
  image?: string;
};

function str(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;
}

function fail(file: string, msg: string): never {
  throw new Error(`posts/${file}: ${msg}`);
}

function readMeta(file: string): PostMeta {
  const m = FILE_RE.exec(file);
  if (!m) fail(file, '파일명은 YYYY-MM-DD-영문-slug.md(x) 형식이어야 합니다');
  const [, fileDate, slug, ext] = m;

  const { data } = matter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));

  const title = str(data.title) ?? fail(file, 'title이 없습니다');
  const date = str(data.date) ?? fileDate;
  if (!DATE_RE.test(date)) fail(file, `date 형식이 잘못됐습니다: ${date}`);
  const updated = str(data.updated);
  if (updated && !DATE_RE.test(updated))
    fail(file, `updated 형식이 잘못됐습니다: ${updated}`);
  const category = str(data.category) ?? fail(file, 'category가 없습니다');
  if (!isCategorySlug(category))
    fail(file, `lib/categories.ts에 없는 category입니다: ${category}`);
  const summary = str(data.summary) ?? fail(file, 'summary가 없습니다');
  const tags = Array.isArray(data.tags)
    ? data.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    : [];
  for (const t of tags)
    if (!TAG_RE.test(t))
      fail(file, `태그는 영어 소문자·숫자·하이픈만 쓸 수 있습니다: ${t}`);

  return {
    slug,
    file,
    format: ext as 'md' | 'mdx',
    title,
    date,
    updated,
    category,
    tags,
    summary,
    image: str(data.image),
  };
}

let cache: PostMeta[] | undefined;

/** 모든 글. 최신 글이 앞에 온다. */
export function getAllPosts(): PostMeta[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  const posts = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readMeta)
    .sort((a, b) =>
      a.date === b.date
        ? b.file.localeCompare(a.file)
        : b.date.localeCompare(a.date)
    );

  const seen = new Set<string>();
  for (const p of posts) {
    if (seen.has(p.slug)) fail(p.file, `slug가 겹칩니다: ${p.slug}`);
    seen.add(p.slug);
  }
  cache = posts;
  return posts;
}

export function getPost(slug: string): PostMeta | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

/** 태그와 글 수. 글이 많은 태그가 앞에 온다. */
export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getAllPosts())
    for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
