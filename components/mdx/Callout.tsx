// 메모 박스. .mdx에서 <Callout type="tip">...</Callout>로 쓴다.
import type { ReactNode } from 'react';

const LABELS = {
  note: '메모',
  tip: '팁',
  warning: '주의',
} as const;

export type CalloutType = keyof typeof LABELS;

function Icon({ type }: { type: CalloutType }) {
  return (
    <svg
      className="callout-icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'warning' ? (
        <>
          <path d="M12 3 2 20h20L12 3z" />
          <path d="M12 10v4M12 17h.01" />
        </>
      ) : type === 'tip' ? (
        <>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </>
      )}
    </svg>
  );
}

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
      <Icon type={type} />
      <div className="callout-body min-w-0">
        <p className="callout-title">{title ?? LABELS[type]}</p>
        {children}
      </div>
    </aside>
  );
}
