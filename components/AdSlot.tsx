// 광고 자리. 광고가 늦게 떠도 화면이 밀리지 않도록 높이를 미리 잡는다.
// NEXT_PUBLIC_ADSENSE_CLIENT를 넣기 전까지는 아무것도 그리지 않는다(5단계·8단계 참고).

const HEIGHTS = {
  'post-top': 'min-h-[100px] sm:min-h-[90px]',
  'post-bottom': 'min-h-[280px]',
  sidebar: 'min-h-[250px]',
} as const;

export type AdPosition = keyof typeof HEIGHTS;

export function AdSlot({ position }: { position: AdPosition }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!client) return null;
  return (
    <aside
      aria-label="광고"
      data-ad-position={position}
      className={`ad-slot ${HEIGHTS[position]} my-8 flex items-center justify-center`}
    />
  );
}
