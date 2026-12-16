// 페이지별 메타데이터. Next.js는 openGraph·twitter 객체를 통째로 덮어쓰므로
// 공통 값(사이트 이름, 언어, 카드 종류)을 매번 함께 넣는다.
import type { Metadata } from 'next';
import { SITE } from './site';

// app/opengraph-image.tsx가 만드는 사이트 기본 이미지.
// 글 페이지는 image로 자기 이미지(app/posts/[slug]/opengraph-image.tsx)를 넘긴다.
// (설정의 images가 하위 폴더의 opengraph-image 파일보다 우선하는 것을 빌드로 확인함)
const DEFAULT_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${SITE.name} · ${SITE.title}`,
};

export function pageMeta({
  title,
  description,
  path,
  image,
  openGraph,
}: {
  title?: string;
  description: string;
  path: string;
  /** 대표 이미지. 없으면 사이트 기본 이미지 */
  image?: { url: string; alt: string; width?: number; height?: number };
  openGraph?: Metadata['openGraph'];
}): Metadata {
  const img = image ?? DEFAULT_IMAGE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      url: path,
      title: title ?? `${SITE.name} · ${SITE.title}`,
      description,
      images: [img],
      ...openGraph,
    } as Metadata['openGraph'],
    twitter: {
      card: 'summary_large_image',
      title: title ?? `${SITE.name} · ${SITE.title}`,
      description,
      images: [img],
    },
  };
}
