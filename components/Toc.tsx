'use client';

// 목차. 지금 읽는 섹션을 왼쪽 2px 선으로 표시한다.
import { useEffect, useState } from 'react';

export type TocItem = { id: string; text: string; depth: 2 | 3 };

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;
    const io = new IntersectionObserver(
      () => {
        // 화면 위쪽 1/3 지점을 지난 마지막 제목을 현재 섹션으로 본다.
        const line = window.innerHeight / 3;
        let current: string | undefined;
        for (const h of headings) {
          if (h.getBoundingClientRect().top <= line) current = h.id;
        }
        setActive(current ?? headings[0].id);
      },
      { rootMargin: '0px 0px -66% 0px', threshold: [0, 1] }
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="목차">
      <h2 className="mb-3 text-sm font-bold">목차</h2>
      <ul className="flex flex-col border-l border-line text-sm">
        {items.map((i) => {
          const on = i.id === active;
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={on ? 'location' : undefined}
                className={`-ml-px block border-l-2 py-2 leading-[1.5] ${
                  i.depth === 3 ? 'pl-7' : 'pl-3.5'
                } ${on ? 'border-strong font-medium text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              >
                {i.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
