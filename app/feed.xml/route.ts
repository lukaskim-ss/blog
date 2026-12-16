// RSS 2.0 피드. 네이버 서치어드바이저와 구글 Search Console에 제출할 수 있다.
import { getCategory } from '@/lib/categories';
import { rfc822 } from '@/lib/format';
import { getAllPosts } from '@/lib/posts';
import { absoluteUrl, SITE } from '@/lib/site';

export const dynamic = 'force-static';

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export function GET() {
  const posts = getAllPosts().slice(0, 30);
  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/posts/${p.slug}`);
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(url)}</link>
      <guid isPermaLink="true">${esc(url)}</guid>
      <description>${esc(p.summary)}</description>
      <pubDate>${rfc822(p.date)}</pubDate>
      <category>${esc(getCategory(p.category)?.name ?? p.category)}</category>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${esc(absoluteUrl('/'))}</link>
    <description>${esc(SITE.description)}</description>
    <language>ko</language>
    <atom:link href="${esc(absoluteUrl('/feed.xml'))}" rel="self" type="application/rss+xml"/>
${posts[0] ? `    <lastBuildDate>${rfc822(posts[0].updated ?? posts[0].date)}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
