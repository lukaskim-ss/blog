'use client';

// 유튜브 영상. 처음에는 썸네일만 보여주고, 누르면 플레이어를 불러온다.
// 페이지를 열 때 유튜브 스크립트(수백 KB)와 쿠키를 받지 않기 위해서다.
import Image from 'next/image';
import { useState } from 'react';

export function YouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  const safeId = encodeURIComponent(id);

  return (
    <figure className="youtube not-prose my-8">
      <div className="youtube-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            aria-label={`영상 재생: ${title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${safeId}/hqdefault.jpg`}
              alt=""
              fill
              // 유튜브 CDN 이미지를 그대로 쓴다(Vercel 이미지 최적화 한도를 쓰지 않음).
              unoptimized
            />
            <span className="youtube-play" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}
