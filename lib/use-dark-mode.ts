'use client';

// <html class="dark"> 여부를 구독한다. 서버 렌더링 중에는 null.
import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => mo.disconnect();
}

export function useDarkMode(): boolean | null {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => null
  );
}
