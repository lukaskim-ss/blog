import type { MDXComponents } from 'mdx/types';
import {
  Children,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';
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

const components: MDXComponents = {
  pre: Pre,
  Callout,
  Mermaid,
  VegaChart,
  YouTube,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
