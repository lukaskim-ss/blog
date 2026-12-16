import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// 구글(Googlebot), 네이버(Yeti)를 포함한 모든 검색 로봇에 전체 공개.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
