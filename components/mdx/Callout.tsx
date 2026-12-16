// 메모 박스. .mdx에서 <Callout type="tip">...</Callout>로 쓴다.
import type { ReactNode } from 'react';

const LABELS = {
  note: '메모',
  tip: '팁',
  warning: '주의',
} as const;

export type CalloutType = keyof typeof LABELS;

export function Callout({
  type = 'note',
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout" data-type={type}>
      <p className="callout-title">{title ?? LABELS[type]}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}
