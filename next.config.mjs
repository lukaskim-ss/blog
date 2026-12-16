import path from 'node:path';
import createMDX from '@next/mdx';
import { redirects } from './redirects.mjs';

// Turbopack은 MDX 플러그인을 문자열(패키지 이름 또는 절대 경로)로만 받는다.
// 상대 경로는 .md 파일 위치를 기준으로 풀리므로 절대 경로로 만든다.
const local = (file) => path.join(process.cwd(), 'plugins', file);

// rehype-raw가 MDX 노드를 만나면 오류를 내므로 그대로 통과시킨다.
const MDX_NODES = [
  'mdxjsEsm',
  'mdxFlowExpression',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
  'mdxTextExpression',
];

// 코드 블록 언어. 'mermaid'는 넣지 않는다(다이어그램 컴포넌트가 처리).
const SHIKI_LANGS = [
  'asm',
  'c',
  'cpp',
  'csharp',
  'gdscript',
  'python',
  'javascript',
  'typescript',
  'jsx',
  'tsx',
  'json',
  'yaml',
  'toml',
  'bash',
  'shell',
  'powershell',
  'xml',
  'html',
  'css',
  'sql',
  'diff',
  'markdown',
  'mdx',
];

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [
      'remark-frontmatter',
      'remark-mdx-frontmatter',
      'remark-gfm',
      'remark-math',
      local('remark-demote-headings.mjs'),
    ],
    rehypePlugins: [
      ['rehype-raw', { passThrough: MDX_NODES }],
      local('rehype-katex-mhchem.mjs'),
      [
        '@shikijs/rehype',
        {
          themes: {
            light: 'github-light-default',
            dark: 'github-dark-default',
          },
          // 코드 블록 배경(#F1F0EB) 위에서 4.5:1이 안 되는 두 색을 진하게 바꾼다(6단계 Lighthouse).
          colorReplacements: {
            'github-light-default': {
              '#6e7781': '#5f6872',
              '#8250df': '#7643d0',
            },
          },
          langs: SHIKI_LANGS,
          defaultLanguage: 'text',
        },
      ],
      'rehype-slug',
      local('rehype-toc-export.mjs'),
      local('rehype-image-size.mjs'),
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  serverExternalPackages: ['vega', 'vega-lite'],
  async redirects() {
    return redirects;
  },
};

export default withMDX(nextConfig);
