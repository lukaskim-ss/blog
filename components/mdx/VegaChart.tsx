// Vega-Lite 차트를 서버에서 SVG로 만든다(브라우저에 JS를 보내지 않는다).
// 라이트·다크 두 벌을 만들고 CSS로 하나만 보여준다.
import * as vega from 'vega';
import { compile, type TopLevelSpec } from 'vega-lite';
import { CHART_THEMES, type ChartTheme } from '@/lib/chart-theme';

// Node에는 canvas가 없어서 Vega가 글자 너비를 '0.8 × 글자 수'로 추정한다.
// 한글 라벨이 잘리지 않도록 글자 종류별 너비로 바꾼다(TECH_STACK.md 참고).
const charWidth = (ch: string) =>
  /[ᄀ-ᇿ　-鿿가-힯＀-￯]/.test(ch)
    ? 1.0
    : /[WMmw@]/.test(ch)
      ? 0.85
      : /[iljtfI.,:;'|!]/.test(ch)
        ? 0.3
        : /[A-Z]/.test(ch)
          ? 0.68
          : 0.56;

type TextItem = { text?: unknown; fontSize?: number };
// vega가 내보내지만 타입 정의에는 없는 객체라서 형을 지정한다.
const { textMetrics } = vega as unknown as {
  textMetrics: { width: (item: TextItem, text?: unknown) => number };
};
textMetrics.width = (item, text) => {
  let sum = 0;
  for (const ch of String(text ?? item.text ?? '')) sum += charWidth(ch);
  return Math.ceil(sum * (item.fontSize ?? 11));
};

function vegaConfig(t: ChartTheme) {
  return {
    background: null,
    font: 'IBM Plex Sans KR, sans-serif',
    padding: { left: 10, right: 10, top: 6, bottom: 6 },
    view: { stroke: null },
    range: { category: t.category },
    axis: {
      labelColor: t.muted,
      titleColor: t.secondary,
      labelFontSize: 12,
      titleFontSize: 12,
      titleFontWeight: 500,
      gridColor: t.grid,
      gridWidth: 1,
      domainColor: t.grid,
      tickColor: t.grid,
      labelPadding: 6,
    },
    axisBand: { grid: false, ticks: false, labelAngle: 0 },
    legend: {
      labelColor: t.secondary,
      titleColor: t.secondary,
      labelFontSize: 12,
      titleFontSize: 12,
      symbolType: 'circle',
    },
    title: { color: t.ink, fontSize: 14, fontWeight: 500, anchor: 'start' },
    // 막대는 24px를 넘지 않고, 끝만 4px 둥글게 한다.
    bar: { cornerRadiusEnd: 4, fill: t.category[0], discreteBandSize: 24 },
    line: {
      strokeWidth: 2,
      strokeCap: 'round',
      strokeJoin: 'round',
      stroke: t.category[0],
    },
    point: {
      size: 64,
      filled: true,
      stroke: t.surface,
      strokeWidth: 2,
      fill: t.category[0],
    },
    area: { opacity: 0.1, fill: t.category[0] },
    rule: { stroke: t.secondary, strokeWidth: 1.5, strokeDash: [6, 4] },
    text: { fill: t.secondary, fontSize: 12 },
    scale: { bandPaddingInner: 0.35, bandPaddingOuter: 0.2 },
  };
}

async function toSVG(spec: TopLevelSpec, theme: ChartTheme) {
  const { spec: compiled } = compile(spec, {
    config: vegaConfig(theme) as never,
  });
  const view = new vega.View(vega.parse(compiled), { renderer: 'none' });
  const svg = await view.toSVG();
  view.finalize();
  return svg;
}

type Row = Record<string, unknown>;

function inlineRows(spec: TopLevelSpec): Row[] | undefined {
  const data = (spec as { data?: { values?: unknown } }).data;
  return Array.isArray(data?.values) ? (data.values as Row[]) : undefined;
}

export async function VegaChart({
  spec,
  caption,
}: {
  spec: TopLevelSpec;
  caption?: string;
}) {
  const full = { width: 560, height: 280, ...spec } as TopLevelSpec;
  const [light, dark] = await Promise.all([
    toSVG(full, CHART_THEMES.light),
    toSVG(full, CHART_THEMES.dark),
  ]);
  const rows = inlineRows(full);
  const columns = rows?.length ? Object.keys(rows[0]) : [];
  const label =
    caption ??
    (typeof full.description === 'string' ? full.description : '차트');

  return (
    <figure className="vega-chart not-prose my-8">
      <div
        role="img"
        aria-label={label}
        className="vega-chart-light"
        dangerouslySetInnerHTML={{ __html: light }}
      />
      <div
        role="img"
        aria-label={label}
        className="vega-chart-dark"
        dangerouslySetInnerHTML={{ __html: dark }}
      />
      {caption && <figcaption>{caption}</figcaption>}
      {rows && rows.length > 0 && (
        <details className="vega-chart-table">
          <summary>데이터 표 보기</summary>
          <table>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c}>{String(r[c] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </figure>
  );
}
