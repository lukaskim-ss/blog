// rehype-katex에 화학식(\ce{...}) 확장을 등록한다.
// Turbopack은 플러그인을 문자열(절대 경로)로만 받으므로 별도 파일로 둔다.
import 'katex/contrib/mhchem';
import rehypeKatex from 'rehype-katex';

export default rehypeKatex;
