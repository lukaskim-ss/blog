# 블로그 재구축 계획

- 작성일: 2026-12-16
- 참고 문서: [`TECH_STACK.md`](./TECH_STACK.md)(기술 스택), [`DESIGN.md`](./DESIGN.md)(디자인)
- 목표
  - 기존 코드를 지우고 `posts/`만 남긴 채 새로 만든다.
  - 구글, 네이버 등 검색 포털에서 잘 검색되어야 한다(SEO).
  - 나중에 광고를 붙일 수 있어야 한다.
- 진행 방식: 단계마다 `next build`와 화면을 확인하고 커밋한다.

## 결정 사항

| #   | 항목                    | 결정                                                                                                                                                                                        |
| --- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 자체 도메인             | **미정 (사용자가 알아보는 중).** 처음부터 자체 도메인을 쓰는 것을 추천. 갱신가 기준으로 `.com`, `.page`, `.dev`가 연 $10~13 수준. 8단계 배포 전까지 정하면 되므로 다른 단계는 먼저 진행한다 |
| 2   | 기존 글 15개의 카테고리 | **"프로그래밍" 카테고리 추가** (카테고리 색 4번 슬롯 `#B1489E` / 다크 `#C55BB1`)                                                                                                            |
| 3   | 테스트용 글             | **삭제 완료** (1단계): `test.md`, `test2.md`, `korean-test.md`(tuple 1편과 본문 동일), `pre-rendering.md`, `ssg-ssr.md`(Next.js 튜토리얼 예제), `public/resources/202502_report.png`        |
| 4   | 글 주소(URL) 규칙       | **`/posts/{영문-slug}`로 고정.** 기존 주소는 301 리다이렉트. 세부 규칙은 아래 "글 주소 규칙" 참고                                                                                           |
| 5   | 다크 모드 기본색        | **`#191919` 바탕으로 3단계에서 정한다.** 정한 값은 `DESIGN.md`에 반영                                                                                                                       |
| 6   | 블로그 이름             | **`lukas.log`로 확정** (2026-12-16)                                                                                                                                                         |

## 글 주소 규칙

근거: 구글 공식 가이드("URL structure best practices")는 ID 번호 대신 읽을 수 있는 단어를 쓰고, 단어는 하이픈(-)으로 구분하고 밑줄(_)은 피하라고 권한다.

1. **글 주소는 `/posts/{slug}`** 형식으로 한다. 카테고리와 날짜는 주소에 넣지 않는다(카테고리를 바꿔도 주소가 유지되도록).
2. **파일명이 곧 주소다.** 파일명 앞의 날짜는 정렬용이고, 주소를 만들 때는 뗀다.
   - 예: `posts/2026-12-16-enemy-patrol-ai.mdx` → `/posts/enemy-patrol-ai`
3. **slug는 3~5단어**로, 영어 소문자·숫자·하이픈만 쓴다. 한글 slug는 쓰지 않는다(공유할 때 `%EC%A0%81...`처럼 깨져 보이기 때문).
4. **같은 주제가 이어지면** 끝에 번호를 붙인다. 예: `running-habit-week-2`
5. **한 번 정한 주소는 바꾸지 않는다.** 바꿔야 하면 기존 주소에서 301 리다이렉트를 건다.
6. **다른 페이지 주소:** 카테고리는 `/category/{slug}`, 태그는 `/tags/{tag}`. 태그도 영어 소문자·숫자·하이픈만 쓴다(`lib/posts.ts`가 빌드할 때 검사)
7. **주소 끝 슬래시는 하나로 통일**하고, 모든 페이지에 canonical로 대표 주소를 지정한다.
8. **기존 글:** 지금 주소(제목 기반)에서 새 주소로 301 리다이렉트를 건다(`redirects.mjs`). 1단계에서 아래처럼 바꿨다.

   | 옛 파일                                              | 새 주소                                |
   | ---------------------------------------------------- | -------------------------------------- |
   | `20190422_cpp_member_function_call_and_this_call.md` | `/posts/cpp-member-function-thiscall`  |
   | `20200720_project_stuck.md`                          | `/posts/stuck-devlog-formdata-post`    |
   | `20200824_cpp_tuple_01.md`                           | `/posts/cpp-tuple-implementation-1`    |
   | `20201214_iocp.md`                                   | `/posts/windows-iocp-overview`         |
   | `20201219_wsarecv.md`                                | `/posts/windows-iocp-wsarecv`          |
   | `20210101_csharp - async await 원리.md`              | `/posts/csharp-async-await`            |
   | `20210111_01_Avoid Async Void.md`                    | `/posts/async-await-avoid-async-void`  |
   | `20210118_02_Async all the way.md`                   | `/posts/async-await-all-the-way`       |
   | `20210125_03_Configure Context.md`                   | `/posts/async-await-configure-context` |
   | `20210202_04_Know Your Tools.md`                     | `/posts/async-await-know-your-tools`   |

## 0단계. 프로젝트 초기화

- 기존 `app/`, `components/`, `lib/`, 설정 파일을 지운다. `posts/`와 문서는 남긴다.
- `TECH_STACK.md`의 버전대로 Next 16, React 19, TypeScript, Tailwind 4를 설치한다.
- `package.json`에 `overrides`(`katex`, `postcss-selector-parser`)를 넣는다.
- **확인:** 빈 페이지 빌드 성공, `npm audit` 0건
- **완료 (2026-12-16):** 빌드·ESLint·Prettier 통과, `npm audit` 0건. `katex` override는 `katex`를 설치하는 1단계에서 넣는다(npm의 `$katex` 참조는 직접 의존성이 있어야 동작함).

## 1단계. 콘텐츠 파이프라인과 URL 설계

- `next.config.mjs`에 `@next/mdx` 플러그인을 연결한다. 모든 플러그인은 문자열이나 절대 경로로 지정한다.
- `plugins/rehype-katex-mhchem.mjs`를 만든다.
- `lib/categories.ts`: 카테고리 정의를 한 곳에 모은다(`DESIGN.md`의 슬롯 색).
- `lib/posts.ts`: `fs`와 `gray-matter`로 글 목록과 메타데이터를 읽는다.
- frontmatter 형식: `title`, `date`, `updated`, `category`, `tags`, `summary`, `image`
  - `summary`는 meta description으로, `image`는 대표 이미지(OG)로 쓴다.
- 테스트용 글을 삭제한다(삭제할 목록을 먼저 확인).
- 남은 기존 글의 frontmatter를 새 형식으로 옮기고, 카테고리는 "프로그래밍"으로 지정한다.
- 기존 글의 영문 slug를 제안해서 사용자 확인을 받는다. 그다음 파일명을 `{날짜}-{slug}` 형식으로 바꾸고, 기존 주소는 `next.config`의 `redirects`로 301 리다이렉트한다("글 주소 규칙" 참고).
- **확인:** 기존 `.md` 글이 모두 빌드되는지, `<details>`·`<span>` 같은 HTML이 사라지지 않는지
- **완료 (2026-12-16):**
  - 테스트용 글 5개와 그 글만 쓰던 이미지를 지웠다. 남은 글 10개를 `{날짜}-{slug}.md`로 바꾸고 frontmatter에 `category: programming`과 `summary`를 넣었다. 요약 표시용이던 `<!-- end -->`는 `summary`로 대신해서 지웠다.
  - 빌드 성공(글 10개 정적 생성). `<details>`·`<span>`이 HTML에 남는 것과 옛 주소 10개가 모두 301로 넘어가는 것을 `next start`로 확인했다.
  - 임시 `.mdx` 글로 JSX, KaTeX, 화학식(`\ce{}`), GDScript 하이라이트, ` ```mermaid ` 블록 보존을 확인하고 지웠다.
  - 블로그 이름을 `lukas.log`로 바꿨다.

## 2단계. 본문 렌더링 컴포넌트

- `mdx-components.tsx`: 이미지, 코드 블록, 그리고 `mermaid`·`vega-lite` 코드 블록을 컴포넌트로 바꾸는 연결. 아직 검증하지 않은 부분이라 여기서 확인한다.
- `Mermaid`: 클라이언트에서 지연 로딩하고, 그려지기 전에 높이를 잡아둔다.
- `VegaChart`: 서버에서 SVG로 만들고, 한글 글자 너비 계산 함수를 교체한다.
- `Callout`(메모 박스), `YouTube`(클릭할 때 불러오기): `.mdx`에서 쓰는 컴포넌트
- **확인:** 수식, mhchem, 코드, 다이어그램, 차트가 한 글에서 모두 렌더링되는지
- **완료 (2026-12-16):** 임시 `.mdx` 글 하나에 수식·화학식·C++ 코드·Mermaid 상태도·Vega-Lite 막대 차트·Callout·YouTube를 넣고 Playwright로 열어 모두 그려지는 것을 확인한 뒤 지웠다. 다크 모드로 바꾸면 Mermaid는 다시 그려지고 차트는 다크용 SVG로 바뀐다. 차트 색은 `lib/chart-theme.ts`에 모았다(다크 값은 3단계에서 다시 검증).

## 3단계. 화면과 SEO 마크업 (`DESIGN.md` 기준)

- 디자인 토큰을 Tailwind 테마로 옮기고, 글꼴은 `next/font/google`로 불러온다.
- 다크 모드 기본색을 `#191919` 바탕으로 정하고, 카테고리 색 대비를 다시 검증해서 `DESIGN.md`에 반영한다.
- 공통: 헤더, 푸터, 다크 모드 토글
- 홈: 소개 영역, 카테고리 필터, 월별 목록, 사이드바(달력, 카테고리, 태그, 구독)
- 글 상세: 글 머리, 본문, 목차, 이전/다음 글, 같은 카테고리의 다른 글
- 카테고리 페이지, 태그 페이지
- **시맨틱 HTML:** 페이지마다 `<h1>`은 하나만 두고, `<article>`, `<nav>`, `<time datetime>`을 쓴다.
- **이미지:** `next/image`로 크기를 지정하고 `alt` 문구를 반드시 넣는다.
- **광고 자리 확보:** 글 본문 중간, 글 하단, 사이드바에 광고 자리를 높이를 정해서 비워 둔다. 광고가 늦게 떠도 화면이 밀리지 않게 하기 위해서다. 광고를 켜기 전까지는 숨긴다. `DESIGN.md`에도 반영한다.
- **확인:** 데스크톱(1280px)과 모바일(390px) 스크린샷을 찍어 시안과 비교
- **완료 (2026-12-16):**
  - 홈, 글 상세, 카테고리(`/category/{slug}`), 태그 목록(`/tags`), 태그(`/tags/{tag}`), 소개(`/about`), 404 화면을 만들었다.
  - 다크 모드 기본색을 정해 `DESIGN.md`에 반영했다. 카테고리 색은 다크 카드 배경 위에서 대비가 부족해서, 카테고리 색 글자는 페이지 배경 위에만 쓴다.
  - 기존 글은 본문 소제목에 h1을 써서, 제목을 한 단계씩 내리는 플러그인(`plugins/remark-demote-headings.mjs`)을 넣었다. 목차는 빌드할 때 h2·h3를 모아 만든다(`plugins/rehype-toc-export.mjs`).
  - Playwright로 1280px·390px, 라이트·다크 화면을 찍어 확인했다. 페이지마다 h1 1개, 가로 넘침 없음, 콘솔 오류 없음.
  - 광고 자리는 `components/AdSlot.tsx`. 광고를 켜기 전에는 그리지 않는다.

## 4단계. SEO

- **메타데이터:** Next.js Metadata API로 페이지마다 `title`, `description`, `canonical`, Open Graph, Twitter 카드를 넣는다.
- **`sitemap.xml`, `robots.txt`:** `app/sitemap.ts`, `app/robots.ts`로 자동 생성한다. 네이버 크롤러(Yeti)와 구글 크롤러를 막지 않도록 확인한다.
- **RSS 피드:** 네이버 서치어드바이저에 제출할 수 있다.
- **구조화 데이터(JSON-LD):** 글 페이지에 `BlogPosting`을 넣는다. Next.js 공식 가이드대로 `<script>`로 넣고, `<`를 `<`로 바꿔 XSS를 막는다.
- **OG 이미지:** 글마다 자동 생성한다.
- **검색 포털 소유 확인:** 구글 Search Console과 네이버 서치어드바이저의 확인 메타 태그를 넣는다(Metadata API의 `verification`).
- **완료 (2026-12-16):**
  - 모든 페이지에 title, description, canonical, Open Graph, Twitter 카드(`summary_large_image`)를 넣었다(`lib/seo.ts`). 글 페이지는 `og:type=article`과 작성일·태그를 넣는다.
  - `/sitemap.xml`(글, 카테고리, 태그, 소개), `/robots.txt`(모든 로봇 허용 + sitemap 주소), `/feed.xml`(RSS 2.0, 최근 30개)을 만든다.
  - 글 페이지에 `BlogPosting`, 홈에 `WebSite` JSON-LD를 넣었다(`<`는 `\u003c`로 바꿈).
  - OG 이미지는 사이트 기본(`/opengraph-image`)과 글마다(`/posts/{slug}/opengraph-image`) 빌드할 때 만든다. 한글 글꼴은 Google Fonts에서 이미지에 쓰는 글자만 받는다(빌드 환경에서 `fonts.googleapis.com` 접속 필요).
  - 본문 이미지는 `next/image`로 바꾸고, 빌드할 때 크기를 읽는다. 대체 문구(alt)가 없으면 빌드가 실패한다.
  - 하위 폴더의 `opengraph-image` 파일보다 페이지 설정의 `openGraph.images`가 우선하는 것을 빌드로 확인해서, 글 페이지는 자기 이미지 주소를 직접 넘긴다.
- **Vercel 환경 변수 (8단계에서 설정):**

  | 이름                                                              | 용도                                                                               |
  | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
  | `NEXT_PUBLIC_SITE_URL`                                            | 대표 주소(도메인). 없으면 Vercel 프로덕션 주소를 쓴다                              |
  | `GOOGLE_SITE_VERIFICATION`                                        | Search Console 소유 확인 값                                                        |
  | `NAVER_SITE_VERIFICATION`                                         | 서치어드바이저 소유 확인 값                                                        |
  | `NEXT_PUBLIC_ADSENSE_CLIENT`                                      | 애드센스 게시자 ID(`ca-pub-…`). 넣으면 애드센스 스크립트와 `ads.txt` 내용이 생긴다 |
  | `NEXT_PUBLIC_ADSENSE_SLOT_POST_TOP` / `_POST_BOTTOM` / `_SIDEBAR` | 자리별 광고 단위 ID. 넣은 자리만 광고가 나온다                                     |
  | `NEXT_PUBLIC_CONTACT_EMAIL`                                       | 문의 페이지에 공개할 이메일                                                        |

## 5단계. 광고 준비

- **필수 페이지:** 소개, 개인정보처리방침, 연락처 페이지
- **`public/ads.txt`:** 넣을 자리만 만들어 두고, 내용은 애드센스 승인 후 받는 값으로 채운다.
- **유럽 방문자 동의 배너:** 유럽(EEA)·영국·스위스 방문자에게 맞춤 광고를 보여주려면 구글 인증 CMP(동의 관리 도구)가 필수다(구글 공식 정책). 광고를 켤 때 구글의 "개인 정보 보호 및 메시지" 기능으로 해결한다.
- **완료 (2026-12-16):**
  - `/privacy`(개인정보처리방침), `/contact`(문의) 페이지를 만들고 푸터와 sitemap에 넣었다. 소개(`/about`)는 3단계에서 만들었다.
  - 개인정보처리방침은 실제로 처리하는 것만 적었다: Vercel 서버 기록, 다크 모드 설정(localStorage), 누를 때만 불러오는 YouTube, 그리고 광고를 켜면 적용되는 애드센스 쿠키 안내.
  - 문의 페이지의 이메일은 저장소에 적지 않고 `NEXT_PUBLIC_CONTACT_EMAIL`로 넣는다. 넣기 전에는 "연락처를 준비하고 있습니다"로 나온다.
  - `/ads.txt`는 `NEXT_PUBLIC_ADSENSE_CLIENT`를 넣으면 `google.com, pub-…, DIRECT, f08c47fec0942fa0` 한 줄이 자동으로 생긴다.
  - 애드센스 스크립트와 광고 자리는 게시자 ID와 광고 단위 ID를 넣었을 때만 나온다. 임시 ID로 빌드해서 나오는 것을, 빼고 빌드해서 사라지는 것을 확인했다.

## 6단계. 전체 검증

- Turbopack 빌드, `npm audit`, ESLint
- Playwright로 모든 페이지를 돌며 깨진 링크와 콘솔 에러를 확인한다.
- Mermaid를 쓰지 않는 페이지에 mermaid 번들이 포함되지 않는지 확인한다.
- Lighthouse로 SEO와 성능 점수를 확인한다.
- 구글 리치 결과 테스트로 JSON-LD가 제대로 들어갔는지 확인한다.
- `sitemap.xml`과 `robots.txt`를 직접 열어서 확인한다.
- 모든 페이지에 canonical과 description이 있는지 확인한다.
- **완료 (2026-12-16, 7단계 샘플 글 포함):**

  | 항목                                   | 결과                                                                                                                   |
  | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
  | 빌드 / ESLint / Prettier / `npm audit` | 통과 / 통과 / 통과 / 취약점 0건                                                                                        |
  | sitemap의 48개 페이지 (Playwright)     | 모두 200, h1 1개, canonical·description·og:image 있음, alt 없는 이미지 0개, 콘솔 오류 0건                              |
  | 내부 링크 49개                         | 모두 200                                                                                                               |
  | 옛 주소 리다이렉트                     | 확인한 8개 모두 301                                                                                                    |
  | Mermaid 번들                           | Mermaid가 없는 페이지는 JS 8개(압축 전 489KB), Mermaid 글은 JS 20개(1,269KB). 다이어그램이 있는 글에서만 추가로 받는다 |
  | Lighthouse 13.8 (홈, 글 3개)           | SEO 100, 접근성 100, 권장사항 100, 성능 데스크톱 100 / 모바일 94~98, CLS 0                                             |
  - Lighthouse에서 찾아 고친 것: 한글 글꼴이 늦게 도착하면서 생긴 화면 밀림(CLS 0.14 → 0, 글꼴 `display: 'optional'`), 코드 하이라이트 색 대비 부족(테마를 `github-light-default`로 바꾸고 두 색을 진하게), 파비콘 404(`app/icon.svg` 추가), 달력 링크의 접근 가능한 이름이 보이는 숫자로 시작하지 않는 문제.
  - **아직 못 한 것:** 구글 리치 결과 테스트는 공개 주소가 있어야 하고, 이 작업 환경에서는 구글 검색 도구에 접속할 수 없다. 8단계 배포 후 글 주소 하나를 https://search.google.com/test/rich-results 에 넣어 확인한다. JSON-LD에는 구글이 BlogPosting에 권장하는 `headline`, `image`, `datePublished`, `dateModified`, `author`(name, url)를 모두 넣었다.
  - 이 환경에서는 `NEXT_PUBLIC_SITE_URL`이 없어 sitemap·canonical 주소가 `http://localhost:3000`으로 나온다. Vercel에서는 프로덕션 주소가 들어간다.

## 7단계. 샘플 포스트 (카테고리별 2개)

| 카테고리  | 글                         | 형식       | 보여줄 기능                                                                                                  |
| --------- | -------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------ |
| 게임 개발 | ① 적 AI 상태 머신 만들기   | **`.mdx`** | 직접 조작하는 상태 머신 데모 컴포넌트, Mermaid 상태 다이어그램, GDScript 코드, 거리 공식(KaTeX), `<Callout>` |
| 게임 개발 | ② 타일맵 충돌 버그 기록    | `.md`      | 코드 diff, 시퀀스 다이어그램                                                                                 |
| 주식      | ① 분할 매수 원칙 점검      | `.md`      | 표, 평균 단가 계산식(KaTeX)                                                                                  |
| 주식      | ② 포트폴리오 리밸런싱 메모 | `.md`      | 비중 차트(Vega-Lite)                                                                                         |
| 운동      | ① 하체 루틴 재구성         | `.md`      | 루틴 표, 주간 일정(Mermaid gantt)                                                                            |
| 운동      | ② 러닝 습관 기록           | `.md`      | 거리 기록 그래프(Vega-Lite), 페이스 계산식                                                                   |

- 차트와 표의 숫자는 글 안에 **"샘플 데이터"라고 명시**한다. 실제 종목명이나 수익률은 쓰지 않는다.
- 샘플 글도 SEO 항목(`summary`, 대표 이미지 `alt`)을 모두 채운다.
- 이 글들의 날짜가 달력과 월별 목록에 반영되는지 확인한다.
- **완료 (2026-12-16):** 6개 글을 추가했다. 6단계 검증에 샘플 글을 포함하려고 7단계를 먼저 했다.
  - 글마다 맨 앞에 "샘플 글"이라고 밝히고(`.mdx`는 `<Callout>`, `.md`는 인용문), 숫자가 들어간 글은 "샘플 데이터"라고 적었다. 태그 `sample`을 붙였다. 실제 종목명과 수익률은 쓰지 않았다.
  - 게임 개발 ①(`2026-12-16-enemy-patrol-ai.mdx`)의 데모는 `components/mdx/demos/PatrolDemo.tsx`다. 화면에 보일 때만 움직이고, 버튼(44px)과 슬라이더로도 조작할 수 있다.
  - Mermaid 간트 차트는 기본 설정이면 글자가 너무 작아서, 글 안에서 `%%{init: ...}%%`로 글자 크기와 너비를 지정했다.
  - Playwright로 6개 글을 열어 수식·다이어그램·차트·메모 박스 개수를 세고 화면을 확인했다. 콘솔 오류 없음. 홈 달력(2026년 12월)에 기록한 날 4일이 표시된다.

## 8단계. 배포와 검색 등록

- Vercel에 배포하고 자체 도메인을 연결한다.
- 구글 Search Console과 네이버 서치어드바이저에 사이트를 등록하고, 사이트맵과 RSS를 제출한다. 계정이 필요해서 사용자가 직접 한다.
- 글이 어느 정도 쌓이면 애드센스를 신청한다.

## 확인하지 못한 것

- 네이버 쪽 절차(사이트 등록 → 소유 확인 → 사이트맵/RSS 제출, Yeti 차단 주의)는 블로그와 호스팅 업체 문서에서 확인한 내용이다. 네이버 공식 도움말은 직접 확인하지 못했다.
- 애드센스 승인에 소개·개인정보처리방침 페이지가 필요하다는 점과 `ads.txt` 관련 내용은 구글 공식 문서에서 확인하지 못했다. 일반적으로 권장되는 사항으로 넣었다.

## 참고 자료

- [Next.js 공식 문서 – sitemap.xml / robots.txt / JSON-LD / Metadata](https://github.com/vercel/next.js/tree/canary/docs/01-app)
- [Google Search Central – URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure)
- [Google – EEA·영국·스위스 광고 동의 관리(CMP) 요구사항](https://support.google.com/adsense/answer/13554116?hl=en)
- [Google AdSense – EU 사용자 동의 정책](https://support.google.com/adsense/answer/7670013?hl=en)
- [Google 검색 센터 – 검색엔진 최적화 시작하기](https://developers.google.com/search/docs/fundamentals/get-started?hl=ko)
- [인블로그 – 네이버 공식 SEO 가이드 정리](https://inblog.ai/ko/blog/naver-official-seo-guide)
- [jab-guyver – Yeti용 robots.txt 설정](https://jab-guyver.co.kr/1818)
