// 사이트 전체 정보. 도메인이 정해지면 NEXT_PUBLIC_SITE_URL만 바꾸면 된다.

function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  // Vercel이 넣어 주는 프로덕션 도메인(도메인을 정하기 전까지 사용)
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const SITE = {
  name: 'lukas.log',
  title: '만들고, 투자하고, 움직인 날들의 기록',
  description:
    'AI와 함께 하는 1인 게임 개발, 주식 투자, 운동을 기록하는 블로그. 잘한 날도, 망한 날도 그대로 적습니다.',
  tagline: '잘한 날도, 망한 날도 그대로 적습니다.',
  author: 'Lukas',
  locale: 'ko_KR',
  url: siteUrl(),
} as const;

export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE.url + '/').toString();
}
