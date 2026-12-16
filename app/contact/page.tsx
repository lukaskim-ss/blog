import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: '문의',
  description: `${SITE.name}에 연락하는 방법`,
  path: '/contact',
});

export default function ContactPage() {
  // 공개할 연락처는 환경 변수로 넣는다(저장소에 개인 연락처를 적지 않기 위해).
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <article className="max-w-[720px]">
        <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
          문의
        </h1>
        <div className="post-body mt-8">
          <p>
            글에 대한 의견, 잘못된 내용 제보, 그 밖의 문의는 아래 연락처로 보내
            주세요.
          </p>
          {email ? (
            <p>
              이메일: <a href={`mailto:${email}`}>{email}</a>
            </p>
          ) : (
            <p>연락처를 준비하고 있습니다.</p>
          )}
        </div>
      </article>
    </main>
  );
}
