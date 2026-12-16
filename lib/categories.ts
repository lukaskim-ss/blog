// 카테고리 정의. 색은 DESIGN.md의 10색 팔레트 슬롯을 따른다.
// 새 카테고리는 아래 배열에 추가하고, 비어 있는 다음 슬롯 색을 쓴다(최대 10개).

export type Category = {
  slug: string;
  name: string;
  description: string;
  /** DESIGN.md 팔레트 슬롯 번호(1~10) */
  slot: number;
  light: string;
  dark: string;
};

export const CATEGORIES = [
  {
    slug: 'gamedev',
    name: '게임 개발',
    description: 'AI와 함께 혼자 만드는 작은 게임의 개발 기록',
    slot: 1,
    light: '#5B3FD9',
    dark: '#7E6DFF',
  },
  {
    slug: 'stocks',
    name: '주식',
    description: '투자 원칙, 매매 기록, 복기',
    slot: 2,
    light: '#0B7A50',
    dark: '#339468',
  },
  {
    slug: 'fitness',
    name: '운동',
    description: '운동 루틴과 몸의 변화 기록',
    slot: 3,
    light: '#B4470F',
    dark: '#D36333',
  },
  {
    slug: 'programming',
    name: '프로그래밍',
    description: 'C++, C#, 네트워크 등 프로그래밍 공부 정리',
    slot: 4,
    light: '#B1489E',
    dark: '#C55BB1',
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORIES.some((c) => c.slug === slug);
}
