// 날짜 표시. 글의 날짜는 'YYYY-MM-DD' 문자열이다(시간대 변환 없음).

export function dotDate(date: string): string {
  return date.replaceAll('-', '.');
}

/** 'MM.DD' */
export function shortDate(date: string): string {
  return date.slice(5).replace('-', '.');
}

/** '2026년 12월' */
export function monthLabel(date: string): string {
  return `${date.slice(0, 4)}년 ${Number(date.slice(5, 7))}월`;
}

/** 'YYYY-MM-DD' → 한국 시간 자정의 ISO 8601 문자열 (구조화 데이터, RSS용) */
export function kstTime(date: string): string {
  return `${date}T00:00:00+09:00`;
}

/** RSS용 RFC 822 날짜 */
export function rfc822(date: string): string {
  return new Date(kstTime(date)).toUTCString();
}
