import Link from 'next/link';
import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 text-[13px] text-muted sm:px-8">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <nav aria-label="사이트 정보" className="flex flex-wrap gap-x-4">
          <Link href="/about" className="flex min-h-11 items-center">
            소개
          </Link>
          <Link href="/privacy" className="flex min-h-11 items-center">
            개인정보처리방침
          </Link>
          <Link href="/contact" className="flex min-h-11 items-center">
            문의
          </Link>
          <a href="/feed.xml" className="flex min-h-11 items-center">
            RSS
          </a>
        </nav>
      </div>
    </footer>
  );
}
