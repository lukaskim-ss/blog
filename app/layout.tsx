import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'lukas.log',
  description: '잘한 날도, 망한 날도 그대로 적습니다.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
