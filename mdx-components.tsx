import type { MDXComponents } from 'mdx/types';
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import Image from 'next/image';
import { Callout } from '@/components/mdx/Callout';
import { Mermaid } from '@/components/mdx/Mermaid';
import { VegaChart } from '@/components/mdx/VegaChart';
import { YouTube } from '@/components/mdx/YouTube';

type CodeProps = { className?: string; children?: ReactNode };

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((c) => (typeof c === 'string' ? c : ''))
    .join('');
}

// Shiki가 처리하지 않은 코드 블록(```mermaid, ```vega-lite)은
// <pre><code class="language-xxx">로 남는다. 이것을 컴포넌트로 바꾼다.
function Pre(props: ComponentPropsWithoutRef<'pre'>) {
  const kids = Children.toArray(props.children);
  const child = kids.length === 1 ? kids[0] : undefined;
  if (isValidElement(child)) {
    const { className, children } = (child as ReactElement<CodeProps>).props;
    const code = textOf(children).replace(/\n$/, '');
    if (className === 'language-mermaid') return <Mermaid chart={code} />;
    if (className === 'language-vega-lite') {
      return <VegaChart spec={JSON.parse(code)} />;
    }
  }
  return <pre {...props} />;
}

// 본문 이미지. rehype-image-size가 넣은 width·height로 자리를 미리 잡는다.
// title을 쓰면(![설명](/a.png "캡션")) 아래에 캡션을 붙인다.
function Img(props: ComponentPropsWithoutRef<'img'>) {
  const { src, alt, title, width, height } = props;
  if (typeof src !== 'string') return null;
  const img =
    width && height ? (
      <Image
        src={src}
        alt={alt ?? ''}
        width={Number(width)}
        height={Number(height)}
        sizes="(max-width: 768px) 100vw, 720px"
        className="h-auto w-full"
      />
    ) : (
      // 외부 이미지는 크기를 알 수 없어 그대로 둔다.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" />
    );
  return title ? (
    <span className="post-figure block">
      {img}
      <span className="mt-2.5 block text-center text-sm text-muted">
        {title}
      </span>
    </span>
  ) : (
    img
  );
}

const components: MDXComponents = {
  pre: Pre,
  img: Img,
  Callout,
  Mermaid,
  VegaChart,
  YouTube,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
