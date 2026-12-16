// ads.txt. 애드센스 게시자 ID(NEXT_PUBLIC_ADSENSE_CLIENT, 예: ca-pub-123...)를 넣으면
// 구글이 안내하는 한 줄이 자동으로 들어간다. 넣기 전에는 주석만 있다.
export const dynamic = 'force-static';

export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const pub = client?.replace(/^ca-/, '');
  const body = pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : '# 애드센스 승인 후 NEXT_PUBLIC_ADSENSE_CLIENT를 설정하면 채워집니다.\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
