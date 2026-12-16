// 차트·다이어그램 색. 값은 DESIGN.md의 토큰과 카테고리 팔레트를 따른다.
// 다크 값은 3단계에서 다크 모드 기본색을 정하면서 다시 검증한다.

export type ChartTheme = {
  surface: string;
  ink: string;
  secondary: string;
  muted: string;
  grid: string;
  category: string[];
};

export const CHART_THEMES: { light: ChartTheme; dark: ChartTheme } = {
  light: {
    surface: '#FAFAF7',
    ink: '#1A1A1A',
    secondary: '#4A4945',
    muted: '#5F5E59',
    grid: '#E6E4DE',
    category: [
      '#5B3FD9',
      '#0B7A50',
      '#B4470F',
      '#B1489E',
      '#86700A',
      '#1178AE',
      '#C64060',
      '#8758C9',
      '#517E01',
      '#4F69D7',
    ],
  },
  dark: {
    surface: '#191919',
    ink: '#EDEDEA',
    secondary: '#C4C2BC',
    muted: '#A3A19B',
    grid: '#33322F',
    category: [
      '#7E6DFF',
      '#339468',
      '#D36333',
      '#C55BB1',
      '#988227',
      '#2D8AC1',
      '#DB5471',
      '#9A6CDF',
      '#629023',
      '#5F7CEC',
    ],
  },
};
