import type { MDXComponents } from 'mdx/types';

// MDX 요소를 컴포넌트로 바꾸는 곳. 2단계에서 mermaid·vega-lite 코드 블록 등을 연결한다.
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
