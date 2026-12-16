// 광고 자리. 광고가 늦게 떠도 화면이 밀리지 않도록 높이를 미리 잡는다.
// 게시자 ID(NEXT_PUBLIC_ADSENSE_CLIENT)와 자리별 광고 단위 ID를 넣기 전에는 아무것도 그리지 않는다.
import { AdUnit } from './AdUnit';

const POSITIONS = {
  'post-top': {
    height: 'min-h-[100px] sm:min-h-[90px]',
    slot: process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_TOP,
  },
  'post-bottom': {
    height: 'min-h-[280px]',
    slot: process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_BOTTOM,
  },
  sidebar: {
    height: 'min-h-[250px]',
    slot: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
  },
} as const;

export type AdPosition = keyof typeof POSITIONS;

export function AdSlot({ position }: { position: AdPosition }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const { height, slot } = POSITIONS[position];
  if (!client || !slot) return null;
  return (
    <aside aria-label="광고" className={`my-8 ${height}`}>
      <AdUnit client={client} slot={slot} />
    </aside>
  );
}
