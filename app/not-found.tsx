import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-16 pb-24 sm:px-8">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-4 text-[32px] leading-[1.3] font-bold">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-4 text-secondary">
        주소가 바뀌었거나 지워진 기록일 수 있습니다.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center border-b border-strong font-medium"
      >
        전체 기록 보기
      </Link>
    </main>
  );
}
