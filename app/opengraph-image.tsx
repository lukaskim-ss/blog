import { ogImage, OG_SIZE } from '@/lib/og';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name} — ${SITE.title}`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({
    eyebrow: '일상 기록',
    title: SITE.title,
    footer: '게임 개발 · 주식 · 운동',
  });
}
