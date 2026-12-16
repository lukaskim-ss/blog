// 옛 블로그 주소 → 새 주소 (301).
// 옛 주소는 글 제목을 변환한 값(/posts/{제목})이었다. 공백은 '+'로 바뀌었다.
// path-to-regexp에서 '+'는 특수 문자이므로 source를 만들 때 이스케이프한다.

const OLD_POSTS = [
  ['Cpp+멤버함수+호출과+this+call', 'cpp-member-function-thiscall'],
  [
    'Stuck+개발삽질일지+01+-+POST로+FormData+전송하기',
    'stuck-devlog-formdata-post',
  ],
  ['cpp+tuple+따라하기+1편', 'cpp-tuple-implementation-1'],
  ['IOCP+-+개요', 'windows-iocp-overview'],
  ['IOCP+-+WSARecv', 'windows-iocp-wsarecv'],
  ['CSharp+asyncawait+원리', 'csharp-async-await'],
  [
    'AsyncAwait+-+Best+Practices+in+Asynchronous+Programming+1편+-+Avoid+Async+Void',
    'async-await-avoid-async-void',
  ],
  [
    'AsyncAwait+-+Best+Practices+in+Asynchronous+Programming+2편+-+Async+all+the+way',
    'async-await-all-the-way',
  ],
  [
    'AsyncAwait+-+Best+Practices+in+Asynchronous+Programming+3편+-+Configure+Context',
    'async-await-configure-context',
  ],
  [
    'AsyncAwait+-+Best+Practices+in+Asynchronous+Programming+4편+-+Know+Your+Tools',
    'async-await-know-your-tools',
  ],
];

// 한글은 요청 경로와 같은 퍼센트 인코딩(대문자 hex)으로 맞춰야 일치한다.
const escape = (s) =>
  s
    .replace(/[^\x00-\x7F]+/g, (c) => encodeURIComponent(c))
    .replace(/[+()?*:{}]/g, (c) => `\\${c}`);

export const redirects = OLD_POSTS.map(([oldSlug, slug]) => ({
  source: `/posts/${escape(oldSlug)}`,
  destination: `/posts/${slug}`,
  statusCode: 301,
}));
