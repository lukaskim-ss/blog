import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: '개인정보처리방침',
  description: `${SITE.name}의 개인정보처리방침`,
  path: '/privacy',
});

// 시행일. 내용을 바꾸면 날짜도 바꾼다.
const EFFECTIVE = '2026-12-16';

export default function PrivacyPage() {
  const ads = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <article className="max-w-[720px]">
        <h1 className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[44px]">
          개인정보처리방침
        </h1>
        <p className="mt-4 font-mono text-sm text-muted">
          시행일{' '}
          <time dateTime={EFFECTIVE}>{EFFECTIVE.replaceAll('-', '.')}</time>
        </p>
        <div className="post-body mt-8">
          <p>
            {SITE.name}(이하 &lsquo;이 블로그&rsquo;)는 회원 가입이나 댓글
            기능이 없으며, 방문자에게 이름·이메일 같은 개인정보를 직접 받지
            않습니다. 다만 아래와 같이 일부 정보가 자동으로 처리될 수 있습니다.
          </p>

          <h2>1. 자동으로 수집되는 정보</h2>
          <ul>
            <li>
              <strong>서버 접속 기록:</strong> 이 블로그는 Vercel에서
              호스팅됩니다. 페이지를 요청하면 IP 주소, 브라우저 정보, 요청 시각
              등이 Vercel의 서버 기록에 남을 수 있습니다. 이 기록은 Vercel의
              개인정보처리방침에 따라 처리됩니다.
            </li>
            <li>
              <strong>브라우저 저장소:</strong> 다크 모드 설정을 기억하기 위해
              브라우저의 localStorage에 <code>theme</code> 값을 저장합니다. 이
              값은 방문자의 기기에만 저장되고 서버로 전송되지 않습니다.
            </li>
          </ul>

          <h2>2. 외부 서비스</h2>
          <ul>
            <li>
              <strong>YouTube:</strong> 글에 들어간 영상은 재생 버튼을 누르기
              전까지 썸네일 이미지만 불러옵니다. 재생 버튼을 누르면
              YouTube(youtube-nocookie.com) 플레이어가 열리며, 이후에는 Google의
              개인정보처리방침이 적용됩니다.
            </li>
            <li>
              <strong>Google 애드센스:</strong>{' '}
              {ads
                ? '이 블로그는 Google 애드센스로 광고를 게재합니다.'
                : '이 블로그는 앞으로 Google 애드센스로 광고를 게재할 수 있습니다. 광고를 게재하면 다음 내용이 적용됩니다.'}
              <ul>
                <li>
                  Google을 비롯한 제3자 공급업체는 쿠키를 사용하여 방문자가 이
                  블로그나 다른 웹사이트를 방문한 기록을 바탕으로 광고를
                  게재합니다.
                </li>
                <li>
                  Google은 광고 쿠키를 사용하여 방문자가 이 블로그나 다른
                  웹사이트를 방문한 기록을 바탕으로 Google과 파트너가 광고를
                  게재할 수 있게 합니다.
                </li>
                <li>
                  방문자는{' '}
                  <a
                    href="https://adssettings.google.com"
                    rel="noopener noreferrer"
                  >
                    Google 광고 설정
                  </a>
                  에서 맞춤 광고를 사용하지 않도록 설정할 수 있습니다. 제3자
                  공급업체의 맞춤 광고는{' '}
                  <a
                    href="https://www.aboutads.info/choices"
                    rel="noopener noreferrer"
                  >
                    aboutads.info
                  </a>
                  에서 거부할 수 있습니다.
                </li>
                <li>
                  Google이 정보를 사용하는 방식은{' '}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    rel="noopener noreferrer"
                  >
                    Google 파트너 사이트 정보 사용 방식
                  </a>
                  에서 확인할 수 있습니다.
                </li>
              </ul>
            </li>
          </ul>

          <h2>3. 쿠키를 거부하는 방법</h2>
          <p>
            브라우저 설정에서 쿠키 저장을 거부하거나 삭제할 수 있습니다. 쿠키를
            거부해도 이 블로그의 글은 모두 읽을 수 있습니다.
          </p>

          <h2>4. 문의</h2>
          <p>
            개인정보와 관련된 문의는 <a href="/contact">문의 페이지</a>의
            연락처로 보내 주세요.
          </p>

          <h2>5. 변경</h2>
          <p>
            이 방침을 바꾸면 이 페이지에 바뀐 내용과 시행일을 함께 적습니다.
          </p>
        </div>
      </article>
    </main>
  );
}
