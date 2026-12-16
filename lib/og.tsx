// OG 이미지(1200×630) 공통 틀. 빌드할 때 한 번 만들어 정적 파일로 둔다.
import { ImageResponse } from 'next/og';
import { SITE } from './site';

export const OG_SIZE = { width: 1200, height: 630 };

// 한글 글꼴은 Google Fonts에서 이미지에 쓰는 글자만 담은 파일을 받아 쓴다(text= 매개변수).
// next/og의 기본 글꼴에는 한글이 없어서 이렇게 하지 않으면 글자가 네모로 나온다.
async function loadFont(family: string, weight: number, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replaceAll(' ', '+')}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(
    /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/
  )?.[1];
  if (!src)
    throw new Error(`OG 이미지 글꼴을 받지 못했습니다: ${family} ${weight}`);
  const res = await fetch(src);
  if (!res.ok)
    throw new Error(`OG 이미지 글꼴을 받지 못했습니다: ${res.status}`);
  return res.arrayBuffer();
}

export async function ogImage({
  eyebrow,
  title,
  footer,
  color = '#1A1A1A',
}: {
  eyebrow: string;
  title: string;
  footer: string;
  color?: string;
}) {
  const sansText = eyebrow + title;
  const monoText = SITE.name + footer;
  const [bold, medium, mono] = await Promise.all([
    loadFont('IBM Plex Sans KR', 700, title),
    loadFont('IBM Plex Sans KR', 500, sansText),
    loadFont('JetBrains Mono', 500, monoText),
  ]);
  const size = title.length > 40 ? 52 : title.length > 24 ? 60 : 68;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#FAFAF7',
        color: '#1A1A1A',
        fontFamily: 'Plex',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 30,
          fontWeight: 500,
          color,
        }}
      >
        <div
          style={{ width: 16, height: 16, borderRadius: 8, background: color }}
        />
        {eyebrow}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: size,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: '-0.02em',
          wordBreak: 'keep-all',
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 28,
          borderTop: '2px solid #1A1A1A',
          fontFamily: 'Mono',
          fontSize: 28,
          color: '#5F5E59',
        }}
      >
        <span style={{ color: '#1A1A1A' }}>{SITE.name}</span>
        <span>{footer}</span>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Plex', data: bold, weight: 700, style: 'normal' },
        { name: 'Plex', data: medium, weight: 500, style: 'normal' },
        { name: 'Mono', data: mono, weight: 500, style: 'normal' },
      ],
    }
  );
}
