'use client';

// Mermaid 다이어그램. 라이브러리가 커서(brotli 약 523KB) 화면에 보일 때만 불러온다.
// 그려지기 전에는 min-height로 자리를 잡아 화면이 밀리지 않게 한다.
import { useEffect, useId, useRef, useState } from 'react';
import { useDarkMode } from '@/lib/use-dark-mode';

export function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = 'mermaid-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState<string>();
  const [error, setError] = useState(false);
  // 다크 모드가 바뀌면 다시 그린다.
  const dark = useDarkMode();
  const [visible, setVisible] = useState(false);

  // 화면 근처에 오면 불러온다.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || dark === null) return;
    let alive = true;
    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: dark ? 'dark' : 'neutral',
          fontFamily: 'IBM Plex Sans KR, sans-serif',
        });
        const result = await mermaid.render(`${id}-${dark ? 'd' : 'l'}`, chart);
        if (alive) setSvg(result.svg);
      })
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [visible, dark, chart, id]);

  return (
    <figure className="mermaid not-prose my-8" ref={ref}>
      {svg ? (
        <div
          className="mermaid-svg"
          role="img"
          aria-label="다이어그램"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        // 그리기 전과 실패했을 때는 원본 코드를 보여준다.
        <pre className="mermaid-source" data-error={error || undefined}>
          {chart}
        </pre>
      )}
    </figure>
  );
}
