# 블로그 기술 스택

- 작성일: 2026-12-16
- 배포: Vercel (일반 배포. `output: 'export'`는 쓰지 않음)
- 검증: Next 16.5.2로 최소 예제를 만들어 Turbopack(기본)과 `--webpack`으로 모두 `next build`를 통과했고, `npm audit` 결과는 0건이었다.

## 요구사항

1. 코드, 차트, 그래프, 다이어그램, 수학·과학 수식을 모두 표현할 수 있어야 한다
2. MDX를 쓸 수 있어야 한다
3. `.md`와 `.mdx`를 한 폴더에서 쉽게 관리할 수 있어야 한다
4. 유지보수가 활발한 최신 스택이어야 한다

## 패키지

버전은 2026-12-16에 npm에서 확인한 값이다.

| 분류               | 패키지                                                           | 버전                             |
| ------------------ | ---------------------------------------------------------------- | -------------------------------- |
| 프레임워크         | `next`, `react`, `react-dom`, `typescript`                       | 16.5.2 / 19.3.1 / 19.3.1 / 6.0.3 |
| MDX                | `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`     | 16.5.2 / 3.1.1 / 3.1.1 / 2.0.14  |
| frontmatter        | `remark-frontmatter`, `remark-mdx-frontmatter`                   | 5.0.0 / 6.0.0                    |
| 글 목록            | `gray-matter`                                                    | 4.0.3                            |
| 마크다운 확장      | `remark-gfm`                                                     | 4.0.1                            |
| 원본 HTML 유지     | `rehype-raw`                                                     | 7.0.0                            |
| 수식               | `remark-math`, `rehype-katex`, `katex` (+ mhchem)                | 6.0.0 / 7.0.1 / 0.19.1           |
| 코드 하이라이트    | `shiki`, `@shikijs/rehype`                                       | 4.6.1                            |
| 다이어그램         | `mermaid` (클라이언트에서 지연 로딩)                             | 12.4.1                           |
| 차트·데이터 그래프 | `vega`, `vega-lite` (서버에서 SVG 생성)                          | 6.4.2 / 6.5.0                    |
| 헤딩               | `rehype-slug`, `rehype-autolink-headings`                        | 6.0.0 / 7.1.0                    |
| 스타일             | `tailwindcss`, `@tailwindcss/postcss`, `@tailwindcss/typography` | 4.3.5 / 4.3.5 / 0.5.20           |

### 버전 메모

- **TypeScript는 6.0.x를 쓴다.** 최신은 7.0.2지만, `eslint-config-next@16.5.2`가 peer dependency로 `typescript >=4.8.4 <6.1.0`을 요구한다.
- **ESLint는 `next lint` 대신 `eslint .`로 실행한다.** 설정은 flat config(`eslint.config.mjs`)에 `eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`, `eslint-config-prettier/flat`을 넣는다.

### 쓰지 않는 것

| 패키지                           | 이유                                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `next-mdx-remote`                | 아카이브됨 (README에 "archived and is no longer supported"라고 명시)                                     |
| Contentlayer                     | 관리 중단                                                                                                |
| `react-markdown`, `highlight.js` | MDX 파이프라인과 Shiki로 대체                                                                            |
| `rehype-sanitize`                | 직접 쓴 글만 다룸. MDX는 어차피 JS로 컴파일됨                                                            |
| PlantUML                         | Java나 외부 서버가 필요                                                                                  |
| `rehype-mermaid`                 | 빌드할 때 Playwright가 필요                                                                              |
| `output: 'export'`               | 기본 이미지 로더를 쓰면 빌드는 성공하지만, 생성된 이미지 경로(`/_next/image?...`)가 실제로 존재하지 않음 |

## 폴더 구조

```txt
posts/                     # .md와 .mdx를 섞어서 보관
  2020-12-14-windows-iocp-overview.md   # → /posts/windows-iocp-overview
  2026-12-16-enemy-patrol-ai.mdx        # → /posts/enemy-patrol-ai
public/posts/<slug>/       # 글에 쓰는 이미지
plugins/                   # 로컬 rehype 플러그인
lib/categories.ts          # 카테고리 정의(이름, 슬롯 색)
lib/posts.ts               # 글 목록과 frontmatter 읽기·검사
redirects.mjs              # 옛 주소 → 새 주소 301
app/posts/[slug]/page.tsx  # 동적 import로 글 렌더링
mdx-components.tsx         # App Router에서 필수
```

## 설정

### package.json `overrides` (필수)

```json
"overrides": {
  "katex": "$katex",
  "postcss-selector-parser": "^7.1.0"
}
```

- `katex`: `rehype-katex@7.0.1`이 `katex ^0.16`에 의존해서 katex 0.16 사본이 하나 더 설치된다. 이 때문에 mhchem이 다른 사본에 등록되어 동작하지 않고, 구버전에는 취약점(GHSA-238p-pmpm-9mq7)도 있다.
- `postcss-selector-parser`: `@tailwindcss/typography@0.5.20`이 취약한 6.0.10 버전을 고정해서 쓴다(GHSA-rj75-hqrm-r3gf).

### next.config.mjs

```js
import createMDX from '@next/mdx';
import path from 'node:path';

// Turbopack에서는 플러그인을 문자열(패키지 이름 또는 "절대 경로")로만 지정할 수 있고, 옵션도 JSON으로 직렬화 가능해야 한다.
// 상대 경로는 .md 파일이 있는 폴더 기준으로 해석되므로 반드시 절대 경로를 쓴다.
const local = (f) => path.join(process.cwd(), 'plugins', f);
const MDX_NODES = [
  'mdxjsEsm',
  'mdxFlowExpression',
  'mdxJsxFlowElement',
  'mdxJsxTextElement',
  'mdxTextExpression',
];

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [
      'remark-frontmatter',
      'remark-mdx-frontmatter',
      'remark-gfm',
      'remark-math',
    ],
    rehypePlugins: [
      ['rehype-raw', { passThrough: MDX_NODES }],
      local('rehype-katex-mhchem.mjs'),
      [
        '@shikijs/rehype',
        {
          themes: { light: 'github-light', dark: 'github-dark' },
          langs: [
            'cpp',
            'c',
            'csharp',
            'js',
            'ts',
            'tsx',
            'json',
            'bash',
            'powershell',
            'xml',
            'html',
            'css',
            'sql',
            'diff',
          ],
        },
      ],
      'rehype-slug',
    ],
  },
});

export default withMDX({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  serverExternalPackages: ['vega', 'vega-lite'],
});
```

### plugins/rehype-katex-mhchem.mjs

```js
import 'katex/contrib/mhchem';
import rehypeKatex from 'rehype-katex';
export default rehypeKatex;
```

`overrides`로 katex를 하나로 합쳐야 동작한다.

### app/posts/[slug]/page.tsx (핵심 부분)

글 목록과 메타데이터는 `lib/posts.ts`가 `fs`와 `gray-matter`로 읽는다. 파일명 `YYYY-MM-DD-{slug}.md(x)`에서 날짜를 떼어 주소를 만든다.

```tsx
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  // 파일명 전체로 import한다. posts/ 폴더의 모든 .md/.mdx가 미리 컴파일된다.
  const { default: Content } = await import(`@/posts/${post.file}`);
  return <Content />;
}
```

- 확장자를 템플릿에 고정해서 나누면(`` `@/posts/${name}.mdx` ``) 그 확장자 파일이 하나도 없을 때 Turbopack 빌드가 `Module not found`로 실패한다(2026-12-16 확인). 그래서 파일명 전체로 import한다.

### redirects.mjs (옛 주소 301)

- 옛 블로그 주소는 제목을 변환한 값(`/posts/IOCP+-+개요`)이었다. `next.config.mjs`의 `redirects()`로 새 주소에 연결한다.
- `source`에서 `+`는 path-to-regexp의 특수 문자라서 `\+`로 이스케이프한다.
- 한글은 `encodeURIComponent`로 퍼센트 인코딩해서 넣어야 매칭된다. 소문자 hex로 요청해도 매칭되는 것을 확인했다.
- `permanent: true`는 308을 돌려준다. 301을 쓰려고 `statusCode: 301`로 지정한다.

## 주의사항

### `.md` / `.mdx`

- `.md`는 MDX가 아니라 일반 마크다운으로 파싱된다. 그래서 본문의 `<`, `{}`, `<!-- -->`가 있어도 빌드가 깨지지 않는다.
- 기존 글을 `.mdx`로 바꾸면 빌드가 깨진다(예: `<!-- -->` 주석). 기존 글은 `.md`로 유지한다.
- `rehype-raw`가 없으면 `.md` 안의 HTML(`<details>`, `<span>` 등)이 에러 없이 사라진다. 기존 글 15개 중 5개가 이런 태그를 쓴다.
- `rehype-raw`를 쓰면 본문에 그냥 쓴 `<int>`도 HTML 태그로 해석되어 보이지 않는다(GitHub과 같은 동작). 이런 글자는 인라인 코드(`` `vector<int>` ``)로 감싼다.

### 코드 하이라이트 (Shiki)

- Shiki에 `mermaid` 문법이 들어 있다. 그래서 `langs`를 명시하지 않으면 ` ```mermaid ` 블록이 코드로 하이라이트되어 다이어그램으로 바꿀 수 없게 된다.
- `langs`에 없는 언어(`mermaid`, `vega-lite`)는 Shiki가 건드리지 않는다. 이때 `fallbackLanguage`는 지정하지 않는다.

### 차트 (Vega-Lite)

- Node 환경(canvas 없음)에서 Vega는 글자 너비를 `0.8 × 글자수 × fontSize`로 추정한다. 그래서 한글이나 넓은 글자가 들어간 라벨이 잘린다.
- 아래처럼 글자 너비 계산 함수를 교체해서 해결한다. 네이티브 패키지인 `canvas`를 설치해도 해결되지만, 의존성이 생긴다.

```js
const w = (ch) =>
  /[ᄀ-ᇿ　-鿿가-힯＀-￯]/.test(ch)
    ? 1.0
    : /[WMmw@]/.test(ch)
      ? 0.85
      : /[iljtfI.,:;'|!]/.test(ch)
        ? 0.3
        : /[A-Z]/.test(ch)
          ? 0.68
          : 0.56;
vega.textMetrics.width = (item, text) => {
  let s = 0;
  for (const ch of String(text ?? item.text ?? '')) s += w(ch);
  return Math.ceil(s * (item.fontSize ?? 11));
};
```

### 다이어그램 (Mermaid)

- 클라이언트 컴포넌트의 `useEffect` 안에서 `import('mermaid')`로 지연 로딩한다.
- Mermaid를 쓰는 글에서만 약 2.33MB(brotli 압축 시 약 523KB)가 추가로 로드된다. 쓰지 않는 페이지에는 포함되지 않는 것을 확인했다.
- 그려지기 전에 `min-height`로 자리를 잡아 레이아웃 밀림(CLS)을 막는다.

### 코드 블록 → 컴포넌트 연결 (2단계에서 확인)

- Shiki가 모르는 언어(`mermaid`, `vega-lite`)의 코드 블록은 `<pre><code class="language-xxx">`로 남는다. `mdx-components.tsx`의 `pre`에서 이 클래스를 보고 `Mermaid`, `VegaChart`로 바꾼다. `.md`와 `.mdx` 모두 동작한다.
- `VegaChart`는 라이트·다크 SVG를 두 벌 만들고 CSS로 하나만 보여준다. SVG에는 `viewBox`가 있어서 `max-width: 100%`로 줄어든다. 서버 SVG라 마우스 툴팁은 없고, 대신 `데이터 표 보기`(`<details>`)를 붙인다.
- `Mermaid`는 화면 근처에 왔을 때(IntersectionObserver) 불러오고, `<html class="dark">`가 바뀌면 다시 그린다.
- `YouTube`는 썸네일을 누를 때 `youtube-nocookie.com` 플레이어를 불러온다. 썸네일은 `unoptimized`로 유튜브 이미지를 그대로 쓴다(Vercel 이미지 최적화 한도를 쓰지 않음).

### 글꼴, 코드 색 (6단계 Lighthouse 결과로 정함)

- IBM Plex Sans KR은 `display: 'optional'`로 불러온다. `'swap'`이면 글꼴이 늦게 도착할 때 줄바꿈이 바뀌어 CLS가 0.14까지 나왔다.
- Shiki 테마는 `github-light-default` / `github-dark-default`. 라이트 테마의 `#6e7781`(주석)과 `#8250df`는 코드 배경 `#F1F0EB` 위에서 4.5:1이 안 돼서 `colorReplacements`로 `#5f6872`, `#7643d0`으로 바꾼다.

### 이미지

- 이미지는 `public/posts/<slug>/`에 두고, 글에서는 `![](/posts/<slug>/a.png)`로 참조한다.

## 아직 검증하지 않은 것

- Vercel 빌드 환경에서의 동작 (폰트, 이미지 최적화 할당량, 함수 번들 크기)
- MathJax로 대체하는 경우
